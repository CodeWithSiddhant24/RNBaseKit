import { apiClient } from '../../../app/services/api';
import type {
  LoginRequestDTO,
  LoginResponseDTO,
  AuthUserDTO,
  RefreshRequestDTO,
  RefreshResponseDTO,
} from './auth.types';

/**
 * Auth API Service
 * Handles all authentication-related API calls to dummyjson.com
 */

/**
 * Login API
 * POST /auth/login
 */
export const loginApi = async (
  payload: LoginRequestDTO
): Promise<LoginResponseDTO> => {
  const response = await apiClient.post<LoginResponseDTO>('/auth/login', payload);
  return response.data;
};

/**
 * Get Current User API
 * GET /auth/me
 */
export const getCurrentUserApi = async (
  accessToken: string
): Promise<AuthUserDTO> => {
  const response = await apiClient.get<AuthUserDTO>('/auth/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return response.data;
};

/**
 * Refresh Token API
 * POST /auth/refresh
 */
export const refreshTokenApi = async (
  payload: RefreshRequestDTO
): Promise<RefreshResponseDTO> => {
  const response = await apiClient.post<RefreshResponseDTO>('/auth/refresh', payload);
  return response.data;
};
