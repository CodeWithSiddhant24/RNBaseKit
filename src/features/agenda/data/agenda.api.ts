import { apiClient } from '../../../app/services/api';
import type { AuthUserDTO } from '../../auth/data/auth.types';

/**
 * Agenda API Service
 * Handles all agenda-related API calls
 * Note: Currently using /auth/me to get user data for agenda screen
 * In a real app, you would have a dedicated /agenda endpoint
 */

/**
 * Get Agenda Data API
 * Fetches user data from /auth/me endpoint
 * AccessToken will be automatically attached by interceptor
 * @returns User data response (will be mapped to agenda data in use case)
 */
export const getAgendaData = async (): Promise<AuthUserDTO> => {
  const response = await apiClient.get<AuthUserDTO>('/auth/me');
  return response.data;
};

