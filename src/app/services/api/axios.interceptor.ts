import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';
import type { ApiErrorResponse, TokenRefreshResponse } from './types';

/**
 * Token Storage Keys
 * These should match your storage service keys
 */
const TOKEN_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
} as const;

import { storage } from '../storage/mmkv';

/**
 * Auth Store Logout Function
 * Imported dynamically to avoid circular dependency
 * This will be set by the interceptor setup
 */
let authLogout: (() => Promise<void>) | null = null;

/**
 * Set Auth Logout Function
 * Called during app initialization to provide logout function
 */
export const setAuthLogout = (logoutFn: () => Promise<void>): void => {
  authLogout = logoutFn;
};

/**
 * Get access token from storage
 * Uses MMKV storage
 */
const getAccessToken = async (): Promise<string | null> => {
  try {
    // Try to get from session first
    const session = storage.getObject<{ accessToken: string }>('authSession');
    if (session?.accessToken) {
      return session.accessToken;
    }
    // Fallback to direct token storage
    return storage.getString(TOKEN_KEYS.ACCESS_TOKEN);
  } catch (error) {
    console.error('Error getting access token:', error);
    return null;
  }
};

/**
 * Get refresh token from storage
 */
const getRefreshToken = async (): Promise<string | null> => {
  try {
    // Try to get from session first
    const session = storage.getObject<{ refreshToken: string }>('authSession');
    if (session?.refreshToken) {
      return session.refreshToken;
    }
    // Fallback to direct token storage
    return storage.getString(TOKEN_KEYS.REFRESH_TOKEN);
  } catch (error) {
    console.error('Error getting refresh token:', error);
    return null;
  }
};

/**
 * Save tokens to storage
 */
const saveTokens = async (
  accessToken: string,
  refreshToken?: string
): Promise<void> => {
  try {
    storage.setString(TOKEN_KEYS.ACCESS_TOKEN, accessToken);
    if (refreshToken) {
      storage.setString(TOKEN_KEYS.REFRESH_TOKEN, refreshToken);
    }
  } catch (error) {
    console.error('Error saving tokens:', error);
  }
};

/**
 * Clear tokens from storage
 */
const clearTokens = async (): Promise<void> => {
  try {
    storage.delete(TOKEN_KEYS.ACCESS_TOKEN);
    storage.delete(TOKEN_KEYS.REFRESH_TOKEN);
    storage.delete('authSession');
  } catch (error) {
    console.error('Error clearing tokens:', error);
  }
};

/**
 * Refresh access token using refresh token
 * Uses a separate axios instance to avoid circular dependency
 */
const refreshAccessToken = async (
  baseURL: string
): Promise<string | null> => {
  try {
    const refreshToken = await getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    // Create a temporary axios instance for refresh to avoid circular dependency
    const refreshClient = axios.create({
      baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Call refresh token endpoint
    const response = await refreshClient.post<TokenRefreshResponse>(
      '/auth/refresh',
      { refreshToken, expiresInMins: 30 }
    );

    const { accessToken, refreshToken: newRefreshToken } = response.data;

    // Save new tokens
    await saveTokens(accessToken, newRefreshToken);

    return accessToken;
  } catch (error) {
    console.error('Error refreshing token:', error);
    // Clear tokens on refresh failure
    await clearTokens();
    return null;
  }
};

/**
 * Flag to prevent multiple simultaneous refresh requests
 */
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

/**
 * Process queued requests after token refresh
 */
const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

/**
 * Request Interceptor
 * Attach access token to requests
 */
const requestInterceptor = async (
  config: InternalAxiosRequestConfig
): Promise<InternalAxiosRequestConfig> => {
  // Skip token attachment for auth endpoints
  if (config.url?.includes('/auth/login') || config.url?.includes('/auth/refresh')) {
    return config;
  }

  const token = await getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};

/**
 * Response Interceptor
 * Handle 401 errors and token refresh
 */
const createResponseInterceptor = (instance: AxiosInstance) => ({
  onFulfilled: (response: any) => response,
  onRejected: async (error: any) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue the request while token is being refreshed
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return instance(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const baseURL = instance.defaults.baseURL || '';
        const newToken = await refreshAccessToken(baseURL);

        if (newToken) {
          processQueue(null, newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return instance(originalRequest);
        } else {
          processQueue(new Error('Failed to refresh token'), null);
          // Clear tokens and trigger logout
          await clearTokens();
          if (authLogout) {
            await authLogout();
          }
          return Promise.reject(error);
        }
      } catch (refreshError) {
        processQueue(refreshError as Error, null);
        // Clear tokens and trigger logout
        await clearTokens();
        if (authLogout) {
          await authLogout();
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Handle other errors
    return Promise.reject(error);
  },
});

/**
 * Setup Interceptors
 * Attach request and response interceptors to axios instance
 */
export const setupInterceptors = (instance: AxiosInstance): void => {
  // Request interceptor
  instance.interceptors.request.use(
    requestInterceptor,
    (error) => Promise.reject(error)
  );

  // Response interceptor
  const responseInterceptor = createResponseInterceptor(instance);
  instance.interceptors.response.use(
    responseInterceptor.onFulfilled,
    responseInterceptor.onRejected
  );
};

