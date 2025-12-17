/**
 * Auth Data Transfer Objects (DTOs)
 * Types for API requests and responses matching dummyjson.com API
 */

/**
 * Login Request DTO
 */
export interface LoginRequestDTO {
  username: string;
  password: string;
  expiresInMins?: number;
}

/**
 * Login Response DTO
 * Response from /auth/login endpoint
 */
export interface LoginResponseDTO {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

/**
 * Auth User DTO
 * Response from /auth/me endpoint
 */
export interface AuthUserDTO {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age?: number;
  gender: string;
  email: string;
  phone?: string;
  username: string;
  password?: string;
  birthDate?: string;
  image: string;
  bloodGroup?: string;
  height?: number;
  weight?: number;
  eyeColor?: string;
  hair?: {
    color?: string;
    type?: string;
  };
  domain?: string;
  ip?: string;
  address?: {
    address?: string;
    city?: string;
    state?: string;
    stateCode?: string;
    postalCode?: string;
    coordinates?: {
      lat?: number;
      lng?: number;
    };
    country?: string;
  };
  macAddress?: string;
  university?: string;
  bank?: {
    cardExpire?: string;
    cardNumber?: string;
    cardType?: string;
    currency?: string;
    iban?: string;
  };
  company?: {
    department?: string;
    name?: string;
    title?: string;
    address?: {
      address?: string;
      city?: string;
      state?: string;
      stateCode?: string;
      postalCode?: string;
      coordinates?: {
        lat?: number;
        lng?: number;
      };
      country?: string;
    };
  };
  ein?: string;
  ssn?: string;
  userAgent?: string;
}

/**
 * Refresh Token Request DTO
 */
export interface RefreshRequestDTO {
  refreshToken: string;
  expiresInMins?: number;
}

/**
 * Refresh Token Response DTO
 */
export interface RefreshResponseDTO {
  accessToken: string;
  refreshToken: string;
}
