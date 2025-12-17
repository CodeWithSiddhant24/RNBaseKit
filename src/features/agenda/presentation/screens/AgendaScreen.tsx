import React from 'react';
import { StyleSheet, RefreshControl } from 'react-native';
import { Screen, Text, Card, Spacer, Loader, AppBar } from '../../../../app/components';
import { useAgenda } from '../hooks/useAgenda';
import { useAuth } from '../../../auth/presentation/hooks/useAuth';
import { useTheme } from '../../../../app/theme';

/**
 * Agenda Screen
 * Main agenda screen with user data and content (migrated from HomeScreen)
 */
export const AgendaScreen: React.FC = () => {
  const { colors, spacing } = useTheme();
  const { user } = useAuth();
  const { agendaData, isLoading, error, refresh, lastFetched } = useAgenda();

  if (isLoading && !agendaData) {
    return (
      <Screen safeArea={false} padding={false}>
        <AppBar />
        <Screen safeArea padding>
          <Loader fullScreen />
        </Screen>
      </Screen>
    );
  }

  return (
    <Screen safeArea={false} padding={false}>
      <AppBar />
      <Screen
        scrollable
        safeArea
        padding
        style={[styles.container, { backgroundColor: colors.background }]}
        scrollViewProps={{
          refreshControl: (
            <RefreshControl
              refreshing={isLoading}
              onRefresh={refresh}
              tintColor={colors.primary}
            />
          ),
        }}
      >
      {/* Welcome Section */}
      <Card variant="elevated" padding>
        <Text variant="h2" style={styles.welcomeTitle}>
          {agendaData?.welcomeMessage || 
            `Welcome, ${user ? `${user.firstName} ${user.lastName}`.trim() : 'User'}!`}
        </Text>
        <Spacer size="sm" />
        <Text variant="body" color="secondary">
          {user?.email || user?.username}
        </Text>
      </Card>

      <Spacer size="lg" />

      {/* Stats Section */}
      {agendaData?.stats && (
        <>
          <Text variant="h3" style={styles.sectionTitle}>
            Statistics
          </Text>
          <Spacer size="md" />
          <Card variant="outlined" padding>
            <Text variant="body">
              Total Users: {agendaData.stats.totalUsers.toLocaleString()}
            </Text>
            <Spacer size="sm" />
            <Text variant="body">
              Total Posts: {agendaData.stats.totalPosts.toLocaleString()}
            </Text>
            <Spacer size="sm" />
            <Text variant="body">
              Total Comments: {agendaData.stats.totalComments.toLocaleString()}
            </Text>
          </Card>
          <Spacer size="lg" />
        </>
      )}

      {/* Recent Activity Section */}
      {agendaData?.recentActivity && agendaData.recentActivity.length > 0 && (
        <>
          <Text variant="h3" style={styles.sectionTitle}>
            Recent Activity
          </Text>
          <Spacer size="md" />
          {agendaData.recentActivity.map((activity) => (
            <Card key={activity.id} variant="outlined" padding style={styles.activityCard}>
              <Text variant="body" style={styles.activityMessage}>
                {activity.message}
              </Text>
              <Spacer size="xs" />
              <Text variant="caption" color="tertiary">
                {activity.type} • {activity.timestamp.toLocaleDateString()}
              </Text>
            </Card>
          ))}
          <Spacer size="lg" />
        </>
      )}

      {/* Featured Content Section */}
      {agendaData?.featuredContent && agendaData.featuredContent.length > 0 && (
        <>
          <Text variant="h3" style={styles.sectionTitle}>
            Featured
          </Text>
          <Spacer size="md" />
          {agendaData.featuredContent.map((content) => (
            <Card key={content.id} variant="elevated" padding style={styles.featuredCard}>
              <Text variant="h4" style={styles.featuredTitle}>
                {content.title}
              </Text>
              {content.description && (
                <>
                  <Spacer size="xs" />
                  <Text variant="body" color="secondary">
                    {content.description}
                  </Text>
                </>
              )}
            </Card>
          ))}
          <Spacer size="lg" />
        </>
      )}

      {/* Error State */}
      {error && (
        <Card variant="outlined" padding style={styles.errorCard}>
          <Text variant="body" color="error">
            {error}
          </Text>
          <Spacer size="sm" />
          <Text variant="caption" color="secondary">
            Pull down to refresh
          </Text>
        </Card>
      )}

      {/* Last Updated */}
      {lastFetched && (
        <Text variant="caption" color="tertiary" style={styles.lastUpdated}>
          Last updated: {lastFetched.toLocaleTimeString()}
        </Text>
      )}

      <Spacer size="xl" />
      </Screen>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeTitle: {
    marginBottom: 4,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  activityCard: {
    marginBottom: 12,
  },
  activityMessage: {
    marginBottom: 4,
  },
  featuredCard: {
    marginBottom: 12,
  },
  featuredTitle: {
    marginBottom: 4,
  },
  errorCard: {
    borderColor: '#FF3B30',
  },
  lastUpdated: {
    textAlign: 'center',
    marginTop: 16,
  },
});
