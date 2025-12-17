/**
 * Agenda Domain Entities
 * Domain representation of agenda/home data
 */

/**
 * Agenda Stats Entity
 */
export interface AgendaStatsEntity {
  totalUsers: number;
  totalPosts: number;
  totalComments: number;
}

/**
 * Recent Activity Entity
 */
export interface RecentActivityEntity {
  id: string;
  type: string;
  message: string;
  timestamp: Date;
}

/**
 * Featured Content Entity
 */
export interface FeaturedContentEntity {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
}

/**
 * Agenda Entity
 * Complete agenda screen data (migrated from Home)
 */
export interface AgendaEntity {
  welcomeMessage: string;
  stats?: AgendaStatsEntity;
  recentActivity?: RecentActivityEntity[];
  featuredContent?: FeaturedContentEntity[];
  lastUpdated: Date;
}

