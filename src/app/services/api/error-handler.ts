import type { AxiosError } from 'axios';
import type { ApiErrorResponse, TypedAxiosError } from './types';

/**
 * Extended Error Constructor with V8-specific captureStackTrace
 * This is a V8-specific feature available in Node.js and Chrome
 */
interface ErrorConstructorWithCapture {
  captureStackTrace?(error: Error, constructorOpt?: Function): void;
}

/**
 * Helper function to safely capture stack trace
 */
const captureStackTrace = (error: Error, constructorOpt?: Function): void => {
  const ErrorWithCapture = Error as unknown as ErrorConstructorWithCapture;
  if (typeof ErrorWithCapture.captureStackTrace === 'function') {
    ErrorWithCapture.captureStackTrace(error, constructorOpt);
  }
};

/**
 * API Error Class
 * Custom error class for API errors
 */
export class ApiError extends Error {
  public code?: string;
  public statusCode?: number;
  public errors?: Record<string, string[]>;
  public originalError?: AxiosError;

  constructor(
    message: string,
    statusCode?: number,
    code?: string,
    errors?: Record<string, string[]>,
    originalError?: AxiosError
  ) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
    this.originalError = originalError;

    // Maintains proper stack trace for where our error was thrown
    captureStackTrace(this, ApiError);
  }
}

/**
 * Network Error Class
 * For network-related errors (no internet, timeout, etc.)
 */
export class NetworkError extends Error {
  public originalError?: AxiosError;

  constructor(message: string, originalError?: AxiosError) {
    super(message);
    this.name = 'NetworkError';
    this.originalError = originalError;

    // Maintains proper stack trace for where our error was thrown
    captureStackTrace(this, NetworkError);
  }
}

/**
 * Parse API Error Response
 * Extract error information from axios error response
 */
export const parseApiError = (error: TypedAxiosError): ApiErrorResponse => {
  const response = error.response?.data;

  if (response && typeof response === 'object') {
    return {
      message: response.message || 'An error occurred',
      code: response.code,
      errors: response.errors,
      statusCode: response.statusCode || error.response?.status,
    };
  }

  // Fallback for non-standard error responses
  return {
    message: error.message || 'An error occurred',
    statusCode: error.response?.status,
  };
};

/**
 * Handle Axios Error
 * Convert axios errors to typed API errors
 */
export const handleApiError = (error: unknown): ApiError | NetworkError => {
  if (!error || typeof error !== 'object') {
    return new ApiError('An unknown error occurred');
  }

  const axiosError = error as TypedAxiosError;

  // Network error (no response)
  if (!axiosError.response) {
    if (axiosError.code === 'ECONNABORTED' || axiosError.message.includes('timeout')) {
      return new NetworkError('Request timeout. Please try again.', axiosError);
    }
    if (axiosError.message.includes('Network Error')) {
      return new NetworkError('Network error. Please check your connection.', axiosError);
    }
    return new NetworkError('Network error occurred', axiosError);
  }

  // API error (with response)
  const apiError = parseApiError(axiosError);
  return new ApiError(
    apiError.message,
    apiError.statusCode,
    apiError.code,
    apiError.errors,
    axiosError
  );
};

/**
 * Check if error is an API error
 */
export const isApiError = (error: unknown): error is ApiError => {
  return error instanceof ApiError;
};

/**
 * Check if error is a network error
 */
export const isNetworkError = (error: unknown): error is NetworkError => {
  return error instanceof NetworkError;
};

/**
 * Get user-friendly error message
 */
export const getErrorMessage = (error: unknown): string => {
  if (isApiError(error)) {
    return error.message;
  }
  if (isNetworkError(error)) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
};

