import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { DrawerNavigator } from './DrawerNavigator';
import { LoginScreen } from '../../features/auth/presentation/screens';
import { useAuth } from '../../features/auth/presentation/hooks/useAuth';
import { Screen, Text } from '../components';

/**
 * RootNavigator
 * Top-level navigator that switches between DrawerNavigator and LoginScreen
 * based on authentication state
 */
export const RootNavigator: React.FC = () => {
  const { status, isAuthenticated, initAuth } = useAuth();

  // Initialize auth on first render
  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // Show loading while hydrating (idle or loading)
  if (status === 'idle' || status === 'loading') {
    return (
      <Screen safeArea style={styles.loadingContainer}>
        <Text>Loading...</Text>
        <ActivityIndicator size="large" style={styles.spinner} />
      </Screen>
    );
  }

  // After hydration, conditionally render based on auth state
  if (isAuthenticated) {
    return <DrawerNavigator />;
  }

  return <LoginScreen />;
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinner: {
    marginTop: 16,
  },
});

