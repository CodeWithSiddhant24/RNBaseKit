import { create } from 'zustand';
import type { AuthSession, AuthUser } from '../../domain/auth.entities';
import {
  loginUseCase,
  loadStoredSessionUseCase,
  fetchCurrentUserUseCase,
  refreshTokenUseCase,
} from '../../domain/auth.usecases';
import { storage } from '../../../../app/services/storage';

/**
 * Auth Status Type
 */
export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated';

/**
 * Auth State Interface
 */
export interface AuthState {
  session: AuthSession | null;
  user: AuthUser | null;
  status: AuthStatus;
  error: string | null;

  initAuth: () => Promise<void>;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

/**
 * Auth Zustand Store
 * Manages authentication state
 */
export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  user: null,
  status: 'idle',
  error: null,

  /**
   * Initialize Auth
   * Loads stored session on app start
   */
  initAuth: async () => {
    set({ status: 'loading' });
    try {
      const session = loadStoredSessionUseCase();
      if (session) {
        set({
          session,
          user: session.user,
          status: 'authenticated',
          error: null,
        });
      } else {
        set({
          session: null,
          user: null,
          status: 'unauthenticated',
          error: null,
        });
      }
    } catch (error) {
      set({
        session: null,
        user: null,
        status: 'unauthenticated',
        error: error instanceof Error ? error.message : 'Failed to initialize auth',
      });
    }
  },

  /**
   * Login
   * Handles user login
   */
  login: async (username: string, password: string) => {
    set({ status: 'loading', error: null });
    try {
      const session = await loginUseCase(username, password);
      set({
        session,
        user: session.user,
        status: 'authenticated',
        error: null,
      });
    } catch (error) {
      set({
        session: null,
        user: null,
        status: 'unauthenticated',
        error: error instanceof Error ? error.message : 'Login failed',
      });
      throw error;
    }
  },

  /**
   * Logout
   * Handles user logout
   */
  logout: async () => {
    storage.clearKey('authSession');
    set({
      session: null,
      user: null,
      status: 'unauthenticated',
      error: null,
    });
  },
}));
