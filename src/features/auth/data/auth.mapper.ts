import type {
  LoginResponseDTO,
  AuthUserDTO,
} from './auth.types';
import type { AuthUser, AuthSession } from '../domain/auth.entities';

/**
 * Auth Mapper
 * Maps DTOs (Data Transfer Objects) to Domain Entities
 */

/**
 * Map Login Response to Session Entity
 */
export const mapLoginResponseToSession = (
  login: LoginResponseDTO
): AuthSession => {
  const user: AuthUser = {
    id: login.id,
    firstName: login.firstName,
    lastName: login.lastName,
    email: login.email,
    username: login.username,
    image: login.image,
    gender: login.gender,
  };

  return {
    accessToken: login.accessToken,
    refreshToken: login.refreshToken,
    user,
  };
};

/**
 * Map Auth User DTO to Auth User Entity
 */
export const mapAuthUserDTOToAuthUser = (dto: AuthUserDTO): AuthUser => {
  return {
    id: dto.id,
    firstName: dto.firstName,
    lastName: dto.lastName,
    email: dto.email,
    username: dto.username,
    image: dto.image,
    phone: dto.phone,
    gender: dto.gender,
    role: dto.company?.title,
  };
};

/**
 * Merge User into Session
 * Returns a new session object with updated user
 */
export const mergeUserIntoSession = (
  session: AuthSession,
  user: AuthUser
): AuthSession => {
  return {
    ...session,
    user,
  };
};
