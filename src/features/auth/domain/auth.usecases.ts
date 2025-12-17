import {
  loginApi,
  getCurrentUserApi,
  refreshTokenApi,
} from '../data/auth.api';
import {
  mapLoginResponseToSession,
  mapAuthUserDTOToAuthUser,
  mergeUserIntoSession,
} from '../data/auth.mapper';
import type { AuthSession, AuthUser } from './auth.entities';
import { storage } from '../../../app/services/storage';

/**
 * Auth Use Cases
 * Business logic for authentication operations
 */

const AUTH_SESSION_KEY = 'authSession';

/**
 * Login Use Case
 * Handles user login flow
 */
export const loginUseCase = async (
  username: string,
  password: string
): Promise<AuthSession> => {
  const loginResponse = await loginApi({
    username,
    password,
    expiresInMins: 30,
  });

  const session = mapLoginResponseToSession(loginResponse);
  
  try {
    storage.setObject(AUTH_SESSION_KEY, session);
  } catch (error) {
    // Handle MMKV errors (e.g., remote debugging)
    console.warn('Failed to save session to storage:', error);
    // Continue anyway - session is still returned
  }

  return session;
};

/**
 * Load Stored Session Use Case
 * Restores session from storage
 */
export const loadStoredSessionUseCase = (): AuthSession | null => {
  try {
    const session = storage.getObject<AuthSession>(AUTH_SESSION_KEY);
    console.log('session', session);
    return session;
  } catch (error) {
    console.log('error', error);
    // Handle MMKV errors (e.g., remote debugging)
    console.warn('Failed to load stored session:', error);
    return null;
  }
};

/**
 * Fetch Current User Use Case
 * Fetches current authenticated user data
 */
export const fetchCurrentUserUseCase = async (
  accessToken: string
): Promise<AuthUser> => {
  const userDTO = await getCurrentUserApi(accessToken);
  const user = mapAuthUserDTOToAuthUser(userDTO);
  return user;
};

/**
 * Refresh Token Use Case
 * Refreshes access token using refresh token
 */
export const refreshTokenUseCase = async (): Promise<AuthSession | null> => {
  const session = loadStoredSessionUseCase();

  if (!session || !session.refreshToken) {
    return null;
  }

  const refreshResponse = await refreshTokenApi({
    refreshToken: session.refreshToken,
    expiresInMins: 30,
  });

  const updatedSession: AuthSession = {
    accessToken: refreshResponse.accessToken,
    refreshToken: refreshResponse.refreshToken,
    user: session.user,
  };

  try {
    storage.setObject(AUTH_SESSION_KEY, updatedSession);
  } catch (error) {
    // Handle MMKV errors (e.g., remote debugging)
    console.warn('Failed to save refreshed session to storage:', error);
    // Continue anyway - session is still returned
  }

  return updatedSession;
};
