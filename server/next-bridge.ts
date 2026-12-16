import { Readable } from 'node:stream';
import { EventEmitter } from 'node:events';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { getExpressApp } from './app';

export async function dispatchToExpress(request: NextRequest): Promise<NextResponse> {
  const app = getExpressApp();
  const url = new URL(request.url);
  const fullUrl = `${url.pathname}${url.search}`;

  const rawHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    rawHeaders[key.toLowerCase()] = value;
  });

  let bodyBuffer = Buffer.alloc(0);
  const method = request.method.toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    const ab = await request.arrayBuffer();
    bodyBuffer = Buffer.from(ab);
  }

  const reqStream = new Readable({
    read() {
      // data pushed immediately below
    },
  }) as Readable & {
    method: string;
    url: string;
    originalUrl: string;
    headers: Record<string, string>;
    httpVersion: string;
    httpVersionMajor: number;
    httpVersionMinor: number;
    socket: { remoteAddress: string; encrypted: boolean };
    connection: { remoteAddress: string; encrypted: boolean };
  };

  reqStream.method = method;
  reqStream.url = fullUrl;
  reqStream.originalUrl = fullUrl;
  reqStream.headers = rawHeaders;
  reqStream.httpVersion = '1.1';
  reqStream.httpVersionMajor = 1;
  reqStream.httpVersionMinor = 1;
  const isHttps = url.protocol === 'https:' || rawHeaders['x-forwarded-proto'] === 'https';
  const ip = (rawHeaders['x-forwarded-for'] || '127.0.0.1').split(',')[0].trim();
  reqStream.socket = { remoteAddress: ip, encrypted: isHttps };
  reqStream.connection = reqStream.socket;

  if (bodyBuffer.byteLength > 0) {
    reqStream.push(bodyBuffer);
  }
  reqStream.push(null);

  return new Promise<NextResponse>((resolve, reject) => {
    const headerStore = new Map<string, string | string[]>();
    const chunks: Buffer[] = [];

    const resMock = new EventEmitter() as EventEmitter & {
      statusCode: number;
      statusMessage: string;
      headersSent: boolean;
      finished: boolean;
      writableEnded: boolean;
      locals: Record<string, unknown>;
      setHeader: (name: string, value: number | string | readonly string[]) => unknown;
      getHeader: (name: string) => string | string[] | undefined;
      getHeaders: () => Record<string, string | string[]>;
      getHeaderNames: () => string[];
      hasHeader: (name: string) => boolean;
      removeHeader: (name: string) => void;
      writeHead: (
        status: number,
        reasonOrHeaders?: string | Record<string, string | string[]>,
        maybeHeaders?: Record<string, string | string[]>
      ) => unknown;
      write: (chunk: unknown, encoding?: unknown, cb?: () => void) => boolean;
      end: (chunk?: unknown, encoding?: unknown, cb?: () => void) => unknown;
      flushHeaders: () => void;
    };

    resMock.statusCode = 200;
    resMock.statusMessage = 'OK';
    resMock.headersSent = false;
    resMock.finished = false;
    resMock.writableEnded = false;
    resMock.locals = {};

    resMock.setHeader = (name, value) => {
      const lower = name.toLowerCase();
      if (Array.isArray(value)) {
        headerStore.set(lower, value.map(String));
      } else {
        headerStore.set(lower, String(value));
      }
      return resMock;
    };

    resMock.getHeader = (name) => headerStore.get(name.toLowerCase());
    resMock.getHeaders = () => Object.fromEntries(headerStore.entries());
    resMock.getHeaderNames = () => Array.from(headerStore.keys());
    resMock.hasHeader = (name) => headerStore.has(name.toLowerCase());
    resMock.removeHeader = (name) => {
      headerStore.delete(name.toLowerCase());
    };

    resMock.writeHead = (status, reasonOrHeaders, maybeHeaders) => {
      resMock.statusCode = status;
      const hdrs = typeof reasonOrHeaders === 'object' ? reasonOrHeaders : maybeHeaders;
      if (hdrs) {
        for (const [k, v] of Object.entries(hdrs)) {
          resMock.setHeader(k, v);
        }
      }
      resMock.headersSent = true;
      return resMock;
    };

    resMock.write = (chunk, encoding, cb) => {
      resMock.headersSent = true;
      if (chunk !== undefined && chunk !== null) {
        chunks.push(
          Buffer.isBuffer(chunk)
            ? chunk
            : Buffer.from(String(chunk), typeof encoding === 'string' ? (encoding as BufferEncoding) : 'utf8')
        );
      }
      if (typeof encoding === 'function') (encoding as () => void)();
      else if (typeof cb === 'function') cb();
      return true;
    };

    resMock.end = (chunk, encoding, cb) => {
      if (resMock.writableEnded) return resMock;
      if (chunk !== undefined && chunk !== null && typeof chunk !== 'function') {
        chunks.push(
          Buffer.isBuffer(chunk)
            ? chunk
            : Buffer.from(String(chunk), typeof encoding === 'string' ? (encoding as BufferEncoding) : 'utf8')
        );
      }
      resMock.headersSent = true;
      resMock.finished = true;
      resMock.writableEnded = true;
      resMock.emit('finish');

      const outHeaders = new Headers();
      for (const [key, val] of headerStore.entries()) {
        if (Array.isArray(val)) {
          for (const item of val) outHeaders.append(key, item);
        } else {
          outHeaders.set(key, val);
        }
      }

      const body = chunks.length > 0 ? Buffer.concat(chunks) : null;
      const status = resMock.statusCode || 200;
      const response =
        status === 204 || status === 304 || method === 'HEAD'
          ? new NextResponse(null, { status, headers: outHeaders })
          : new NextResponse(body, { status, headers: outHeaders });

      if (typeof chunk === 'function') (chunk as () => void)();
      else if (typeof encoding === 'function') (encoding as () => void)();
      else if (typeof cb === 'function') cb();

      resolve(response);
      return resMock;
    };

    resMock.flushHeaders = () => {
      resMock.headersSent = true;
    };

    // Invoke Express app with mocked Node IncomingMessage & ServerResponse
    try {
      (app as unknown as (req: unknown, res: unknown, next: (err?: unknown) => void) => void)(
        reqStream,
        resMock,
        (err?: unknown) => {
          if (err) reject(err);
        }
      );
    } catch (err) {
      reject(err);
    }
  });
}
