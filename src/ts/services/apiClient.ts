import type { ApiErrorResponse } from '../types/api.ts';

import { BASE_API_URL } from '../constants.ts';
import { readToken } from '../storage/store.ts';
import { logError } from '../utils/logger.ts';
import { displayLoading } from '../utils/loadingIndicator.ts';

const NOROFF_API_KEY = import.meta.env.VITE_NOROFF_API_KEY;

interface ApiClientOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  authHeaders?: boolean;
}

export async function apiClient<T = unknown>(
  endpoint: string,
  options: ApiClientOptions = {},
): Promise<T | null> {
  const { body, authHeaders = true, ...customOptions } = options;

  const token = readToken();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (authHeaders) {
    headers['Authorization'] = `Bearer ${token}`;
    headers['X-Noroff-API-Key'] = NOROFF_API_KEY;
  }

  const config: RequestInit = {
    method: body ? 'POST' : 'GET',
    ...customOptions,
    headers: {
      ...headers,
      ...customOptions.headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    displayLoading('on');
    const response = await fetch(BASE_API_URL + endpoint, config);

    if (!response.ok) {
      const errorData: ApiErrorResponse = await response.json();
      throw new Error(
        errorData.errors?.[0]?.message ||
          'Error! Something went wrong when calling API', // Add more custom error handling and classes later on
      );
    }

    if (response.status === 204) {
      // Move notification to page entry modules: displayToast('Success!', 'Deletion was successful', 'success');
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    logError(error); // Log error only in development, bypass linting
    throw error;
  } finally {
    displayLoading('off');
  }
}

export const get = <T = unknown>(endpoint: string): Promise<T | null> =>
  apiClient<T>(endpoint);
export const post = <T = unknown>(
  endpoint: string,
  body: unknown,
): Promise<T | null> => apiClient<T>(endpoint, { body });
export const put = <T = unknown>(
  endpoint: string,
  body: unknown,
): Promise<T | null> => apiClient<T>(endpoint, { method: 'PUT', body });
export const del = <T = unknown>(endpoint: string): Promise<T | null> =>
  apiClient<T>(endpoint, { method: 'DELETE' });
