/**
 * Global Shared Types
 * Common types used across the application
 */

/**
 * API Response Wrapper
 * Standard API response structure
 */
export interface ApiResponse<T = unknown> {
  /**
   * Response data
   */
  data: T;

  /**
   * Success message
   */
  message?: string;

  /**
   * Response status code
   */
  statusCode?: number;

  /**
   * Success flag
   */
  success?: boolean;

  /**
   * Timestamp of response
   */
  timestamp?: string;

  /**
   * Additional metadata
   */
  meta?: Record<string, unknown>;
}

/**
 * Pagination Metadata
 */
export interface PaginationMeta {
  /**
   * Current page number (1-indexed)
   */
  currentPage: number;

  /**
   * Number of items per page
   */
  perPage: number;

  /**
   * Total number of items
   */
  total: number;

  /**
   * Total number of pages
   */
  totalPages: number;

  /**
   * Whether there is a next page
   */
  hasNextPage: boolean;

  /**
   * Whether there is a previous page
   */
  hasPrevPage: boolean;
}

/**
 * Paginated Response
 * API response with pagination metadata
 */
export interface Paginated<T = unknown> {
  /**
   * Array of items for current page
   */
  data: T[];

  /**
   * Pagination metadata
   */
  pagination: PaginationMeta;
}

/**
 * Base Entity Interface
 * Common fields for all database entities
 */
export interface BaseEntity {
  /**
   * Unique identifier
   */
  id: string;

  /**
   * Creation timestamp
   */
  createdAt: string | Date;

  /**
   * Last update timestamp
   */
  updatedAt: string | Date;

  /**
   * Soft delete flag (optional)
   */
  deletedAt?: string | Date | null;
}

/**
 * Entity with timestamps only (no id)
 */
export interface Timestamped {
  /**
   * Creation timestamp
   */
  createdAt: string | Date;

  /**
   * Last update timestamp
   */
  updatedAt: string | Date;
}

/**
 * ID-only entity (for references)
 */
export interface EntityId {
  /**
   * Unique identifier
   */
  id: string;
}

/**
 * Pagination Query Parameters
 */
export interface PaginationParams {
  /**
   * Page number (1-indexed)
   */
  page?: number;

  /**
   * Items per page
   */
  limit?: number;

  /**
   * Sort field
   */
  sortBy?: string;

  /**
   * Sort order
   */
  sortOrder?: 'asc' | 'desc';
}

/**
 * Error Response Structure
 */
export interface ErrorResponse {
  /**
   * Error message
   */
  message: string;

  /**
   * Error code
   */
  code?: string;

  /**
   * Field-specific errors
   */
  errors?: Record<string, string[]>;

  /**
   * HTTP status code
   */
  statusCode?: number;

  /**
   * Stack trace (development only)
   */
  stack?: string;
}

/**
 * Success Response
 */
export interface SuccessResponse {
  /**
   * Success message
   */
  message: string;

  /**
   * Success flag
   */
  success: boolean;

  /**
   * Additional data
   */
  data?: unknown;
}

