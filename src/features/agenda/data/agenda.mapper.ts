import type { AuthUserDTO } from '../../auth/data/auth.types';
import type { AgendaEntity } from '../domain/agenda.entities';

/**
 * Agenda Mapper
 * Maps DTOs (Data Transfer Objects) to Domain Entities
 */

/**
 * Map Auth User DTO to Agenda Entity
 * Transforms user data from /auth/me into agenda screen data
 */
export const mapAuthUserToAgendaEntity = (user: AuthUserDTO): AgendaEntity => {
  return {
    welcomeMessage: `Welcome back, ${user.firstName} ${user.lastName}!`,
    stats: undefined, // No stats available from user data
    recentActivity: [
      {
        id: '1',
        type: 'profile',
        message: `Profile updated: ${user.firstName} ${user.lastName}`,
        timestamp: new Date(),
      },
    ],
    featuredContent: user.image
      ? [
          {
            id: '1',
            title: 'Your Profile',
            description: `${user.firstName} ${user.lastName}`,
            imageUrl: user.image,
          },
        ]
      : undefined,
    lastUpdated: new Date(),
  };
};

