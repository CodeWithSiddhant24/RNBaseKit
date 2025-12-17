import { useAuthStore } from '../store/auth.store';

/**
 * Auth Hook
 * Simple wrapper around auth store
 * 
 * @example
 * ```tsx
 * const { session, user, status, isAuthenticated, initAuth, login, logout } = useAuth();
 * 
 * const handleLogin = async () => {
 *   try {
 *     await login('username', 'password');
 *   } catch (error) {
 *     console.error('Login failed:', error);
 *   }
 * };
 * ```
 */
export const useAuth = () => {
  const {
    session,
    user,
    status,
    error,
    initAuth,
    login,
    logout,
  } = useAuthStore();

  const isAuthenticated = status === 'authenticated';
  const isLoading = status === 'loading';

  return {
    session,
    user,
    status,
    isAuthenticated,
    isLoading,
    initAuth,
    login,
    logout,
    error,
  };
};
