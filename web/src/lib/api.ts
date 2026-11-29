import env from '@/config/env';

export const API_BASE_URL = env.apiUrl;
const NORMALIZED_API_BASE = API_BASE_URL.replace(/\/+$/, '').replace(/\/api$/, '');

/**
 * Helper to get full API URL for any path.
 * Automatically normalizes trailing /api and leading slashes.
 */
export const getApiUrl = (endpoint: string): string => {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (cleanEndpoint.startsWith('/api')) {
    return `${NORMALIZED_API_BASE}${cleanEndpoint}`;
  }
  return `${NORMALIZED_API_BASE}/api${cleanEndpoint}`;
};

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('od_admin_token') || localStorage.getItem('token');
}

export function getAdminAuthHeaders(extra?: HeadersInit): Headers {
  const headers = new Headers(extra);
  const token = getAdminToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  return headers;
}

/**
 * Authenticated fetch wrapper for Admin Portal tabs.
 * Automatically attaches Bearer token and forces re-login on HTTP 401.
 */
export async function adminFetch(endpoint: string, options: RequestInit = {}): Promise<Response> {
  const url = endpoint.startsWith('http') ? endpoint : getApiUrl(endpoint);
  const headers = getAdminAuthHeaders(options.headers);
  if (options.body && !headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, { ...options, headers });
  if (res.status === 401 && typeof window !== 'undefined') {
    localStorage.removeItem('od_admin_token');
    localStorage.removeItem('od_admin_user');
    window.location.reload();
  }
  return res;
}

/**
 * Standardized API client with JSON parsing, error handling, and authorization header injection.
 */
export async function apiClient<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string; [key: string]: any }> {
  const url = getApiUrl(endpoint);
  const headers = getAdminAuthHeaders(options.headers);
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  try {
    const res = await fetch(url, {
      ...options,
      headers
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        success: false,
        error: data.error || `HTTP error ${res.status}: ${res.statusText}`
      };
    }

    return data;
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Network request failed'
    };
  }
}

export default apiClient;
