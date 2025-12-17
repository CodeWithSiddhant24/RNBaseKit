/**
 * Agenda Data Transfer Objects (DTOs)
 * Types for API requests and responses
 */

/**
 * Agenda Data DTO
 */
export interface AgendaDataDTO {
  welcomeMessage: string;
  stats?: {
    totalUsers?: number;
    totalPosts?: number;
    totalComments?: number;
  };
  recentActivity?: Array<{
    id: string;
    type: string;
    message: string;
    timestamp: string;
  }>;
  featuredContent?: Array<{
    id: string;
    title: string;
    description?: string;
    imageUrl?: string;
  }>;
}

/**
 * Agenda API Response DTO
 */
export interface AgendaResponseDTO {
  data: AgendaDataDTO;
  message?: string;
  timestamp?: string;
}

