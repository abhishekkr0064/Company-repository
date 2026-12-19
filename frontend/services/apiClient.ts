export class ApiUnavailableError extends Error {
  readonly code = 'BACKEND_UNAVAILABLE';
  readonly status = 503;

  constructor(message = 'Backend API service is currently unavailable.') {
    super(message);
    this.name = 'ApiUnavailableError';
  }
}

export class ApiRequestError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
  }
}

export function getApiBaseUrl(): string {
  if (typeof window === 'undefined') {
    const serverOrigin = (
      process.env.API_ORIGIN ||
      process.env.BACKEND_INTERNAL_URL ||
      'http://127.0.0.1:4000'
    ).replace(/\/+$/, '');
    return `${serverOrigin}/api`;
  }
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!baseUrl) return '/api';
  return baseUrl.replace(/\/+$/, '');
}

export async function apiRequest<TResponse, TPayload = unknown>(
  endpoint: string,
  options?: {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: TPayload;
    signal?: AbortSignal;
    cache?: RequestCache;
  }
): Promise<TResponse> {
  const baseUrl = getApiBaseUrl();
  const isFormData = typeof FormData !== 'undefined' && options?.body instanceof FormData;

  const headers: Record<string, string> = {
    'X-Requested-With': 'XMLHttpRequest',
  };
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(
    `${baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`,
    {
      method: options?.method ?? 'GET',
      credentials: 'include',
      headers,
      cache: options?.cache ?? (options?.method && options.method !== 'GET' ? 'no-store' : 'no-store'),
      body: options?.body
        ? isFormData
          ? (options.body as unknown as BodyInit)
          : JSON.stringify(options.body)
        : undefined,
      signal: options?.signal,
    }
  );

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const payload = (await response.json()) as { message?: string };
      if (payload?.message) errorMessage = payload.message;
    } catch {
      // ignore json parse failure
    }
    throw new ApiRequestError(errorMessage, response.status);
  }

  return (await response.json()) as TResponse;
}

export async function safeServerGet<T>(endpoint: string, fallback: T): Promise<T> {
  try {
    return await apiRequest<T>(endpoint, { cache: 'no-store' });
  } catch {
    return fallback;
  }
}
