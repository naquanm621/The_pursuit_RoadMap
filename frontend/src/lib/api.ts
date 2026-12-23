import { getIdToken, sessionExpired } from './session';

// Same-origin by default: Vercel serves the frontend and /api together, and
// Vite proxies /api to the local backend in development. Set VITE_API_URL
// only if the API is hosted elsewhere (e.g. Render).
const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// POST JSON to our API with the Google ID token attached. Throws on any
// non-2xx response so callers never treat an error body as real data.
export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const token = getIdToken();
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  if (res.status === 401) sessionExpired();
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new ApiError(res.status, data.error ?? `Request failed (${res.status})`);
  }
  return (await res.json()) as T;
}
