import { Readable } from 'node:stream';
import type { NextRequest } from 'next/server';
import { backendApp } from '@/server/app';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function dispatchToExpress(req: NextRequest): Promise<Response> {
  const url = new URL(req.url);
  const fullPath = `${url.pathname}${url.search}`;

  const headersObj: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headersObj[key.toLowerCase()] = value;
  });

  const hasBody = !['GET', 'HEAD'].includes(req.method);
  const bodyBuffer = hasBody ? Buffer.from(await req.arrayBuffer()) : Buffer.alloc(0);

  return new Promise<Response>((resolve, reject) => {
    const reqStream = Readable.from(bodyBuffer.length > 0 ? [bodyBuffer] : []) as Readable & {
      url: string;
      method: string;
      headers: Record<string, string>;
      socket: Record<string, unknown>;
      connection: Record<string, unknown>;
    };

    reqStream.url = fullPath;
    reqStream.method = req.method;
    reqStream.headers = headersObj;
    reqStream.socket = {
      remoteAddress: headersObj['x-forwarded-for']?.split(',')[0]?.trim() || '127.0.0.1',
      encrypted: url.protocol === 'https:' || headersObj['x-forwarded-proto'] === 'https',
    };
    reqStream.connection = reqStream.socket;

    let statusCode = 200;
    const responseHeaders = new Headers();
    const chunks: Buffer[] = [];

    const mockRes: Record<string, unknown> = {
      statusCode: 200,
      locals: {},
      headersSent: false,
      setHeader(name: string, value: string | string[] | number) {
        const key = name.toLowerCase();
        if (key === 'set-cookie') {
          const list = Array.isArray(value) ? value : [String(value)];
          for (const item of list) {
            responseHeaders.append('set-cookie', item);
          }
        } else {
          responseHeaders.set(key, Array.isArray(value) ? value.join(', ') : String(value));
        }
        return this;
      },
      getHeader(name: string) {
        return responseHeaders.get(name.toLowerCase()) ?? undefined;
      },
      getHeaders() {
        const out: Record<string, string> = {};
        responseHeaders.forEach((v, k) => {
          out[k] = v;
        });
        return out;
      },
      hasHeader(name: string) {
        return responseHeaders.has(name.toLowerCase());
      },
      removeHeader(name: string) {
        responseHeaders.delete(name.toLowerCase());
      },
      writeHead(code: number, headers?: Record<string, string | string[]>) {
        statusCode = code;
        (mockRes as { statusCode: number }).statusCode = code;
        if (headers) {
          for (const [k, v] of Object.entries(headers)) {
            (mockRes.setHeader as (n: string, val: string | string[]) => void)(k, v);
          }
        }
        (mockRes as { headersSent: boolean }).headersSent = true;
        return this;
      },
      write(chunk: Buffer | string) {
        if (chunk) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        }
        return true;
      },
      end(chunk?: Buffer | string) {
        if (chunk) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        }
        statusCode = (mockRes.statusCode as number) || statusCode;
        const body = chunks.length > 0 ? Buffer.concat(chunks) : null;
        resolve(
          new Response(body, {
            status: statusCode,
            headers: responseHeaders,
          })
        );
      },
      on() {
        return this;
      },
      once() {
        return this;
      },
      emit() {
        return false;
      },
      removeListener() {
        return this;
      },
    };

    backendApp(
      reqStream as unknown as Parameters<typeof backendApp>[0],
      mockRes as unknown as Parameters<typeof backendApp>[1],
      (err?: unknown) => {
        if (err) {
          reject(err);
        } else {
          resolve(
            new Response(JSON.stringify({ message: 'Not Found' }), {
              status: 404,
              headers: { 'content-type': 'application/json' },
            })
          );
        }
      }
    );
  });
}

export async function GET(req: NextRequest) {
  return dispatchToExpress(req);
}
export async function POST(req: NextRequest) {
  return dispatchToExpress(req);
}
export async function PUT(req: NextRequest) {
  return dispatchToExpress(req);
}
export async function PATCH(req: NextRequest) {
  return dispatchToExpress(req);
}
export async function DELETE(req: NextRequest) {
  return dispatchToExpress(req);
}
export async function OPTIONS(req: NextRequest) {
  return dispatchToExpress(req);
}
