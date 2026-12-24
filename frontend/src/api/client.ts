import axios, { AxiosError, AxiosRequestConfig } from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

export const apiClient = axios.create({
  baseURL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
});

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface ApiFieldError {
  field: string;
  message: string;
}

export class ApiError extends Error {
  status: number;
  errors: ApiFieldError[];

  constructor(message: string, status = 0, errors: ApiFieldError[] = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (error instanceof AxiosError) {
    const payload = error.response?.data as
      | { message?: string; errors?: ApiFieldError[] }
      | undefined;
    return new ApiError(
      payload?.message || error.message || 'Something went wrong. Please try again.',
      error.response?.status ?? 0,
      payload?.errors ?? []
    );
  }
  return new ApiError('Something went wrong. Please try again.');
}

export async function apiGet<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  try {
    const response = await apiClient.get<ApiEnvelope<T>>(url, config);
    return response.data.data;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function apiPost<T>(
  url: string,
  body?: unknown,
  config?: AxiosRequestConfig
): Promise<T> {
  try {
    const response = await apiClient.post<ApiEnvelope<T>>(url, body, config);
    return response.data.data;
  } catch (error) {
    throw toApiError(error);
  }
}

/** Resolve an asset path returned by the API into a browser URL. */
export function assetUrl(path?: string | null): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path;
  const configuredOrigin = import.meta.env.VITE_API_ORIGIN as string | undefined;
  if (configuredOrigin && path.startsWith('/uploads')) {
    return `${configuredOrigin.replace(/\/+$/, '')}${path}`;
  }
  return path;
}
