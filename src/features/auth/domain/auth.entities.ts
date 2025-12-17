/**
 * Auth Domain Entities
 * Clean domain representation of authentication data
 */

/**
 * Auth User Entity
 * Domain representation of an authenticated user
 */
export interface AuthUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  image: string;
  role?: string;
  phone?: string;
  gender?: string;
}

/**
 * Auth Session Entity
 * Represents an active authentication session
 */
export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  user: AuthUser | null;
}
