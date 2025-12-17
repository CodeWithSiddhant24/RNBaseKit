/**
 * Services Barrel Export
 * Central export point for all app services
 * 
 * This allows clean imports from a single location:
 * 
 * @example
 * ```typescript
 * // Instead of:
 * import { apiClient } from '@/app/services/api';
 * import { storage } from '@/app/services/storage';
 * import { networkMonitor } from '@/app/services/network';
 * 
 * // You can use:
 * import { apiClient, storage, networkMonitor } from '@/app/services';
 * ```
 */

// API Services
export {
  apiClient,
  createCustomAxiosClient,
  setupInterceptors,
  setAuthLogout,
  ApiError,
  NetworkError,
  handleApiError,
  parseApiError,
  isApiError,
  isNetworkError,
  getErrorMessage,
} from './api';

export type {
  ApiErrorResponse,
  ApiSuccessResponse,
  TypedAxiosResponse,
  TypedAxiosError,
  TokenRefreshResponse,
} from './api';

// Storage Services
export {
  MMKVStorage,
  storage,
  createStorage,
  StorageKeys,
} from './storage';

// Network Services
export { networkMonitor } from './network';
