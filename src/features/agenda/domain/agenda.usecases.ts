import { getAgendaData } from '../data/agenda.api';
import { mapAuthUserToAgendaEntity } from '../data/agenda.mapper';
import { handleApiError } from '../../../app/services/api';
import type { AgendaEntity } from './agenda.entities';

/**
 * Agenda Use Cases
 * Business logic for agenda operations
 */

/**
 * Get Agenda Data Use Case
 * Fetches user data from /auth/me and transforms it into agenda screen data
 */
export const getAgendaDataUseCase = async (): Promise<AgendaEntity> => {
  try {
    // Get user data from /auth/me endpoint
    // AccessToken is automatically attached by axios interceptor
    const userData = await getAgendaData();
    
    // Transform user data into agenda entity
    const agendaEntity = mapAuthUserToAgendaEntity(userData);
    return agendaEntity;
  } catch (error) {
    const apiError = handleApiError(error);
    throw apiError;
  }
};

