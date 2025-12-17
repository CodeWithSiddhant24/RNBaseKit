import type { AxiosError, AxiosResponse } from 'axios';

/**
 * API Error Response Structure
 */
export interface ApiErrorResponse {
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
  statusCode?: number;
}

/**
 * API Success Response Structure
 */
export interface ApiSuccessResponse<T = unknown> {
  data: T;
  message?: string;
  statusCode?: number;
}

/**
 * Typed Axios Response
 */
export type TypedAxiosResponse<T = unknown> = AxiosResponse<ApiSuccessResponse<T>>;

/**
 * Typed Axios Error
 */
export type TypedAxiosError<T = unknown> = AxiosError<ApiErrorResponse>;

/**
 * Token Refresh Response
 */
export interface TokenRefreshResponse {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
}

