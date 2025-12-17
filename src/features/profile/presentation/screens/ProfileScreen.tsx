import React from 'react';
import { Screen, Text, AppBar } from '../../../../app/components';

/**
 * Profile Screen
 * Placeholder profile screen
 */
export const ProfileScreen: React.FC = () => {
  return (
    <Screen safeArea={false} padding={false}>
      <AppBar />
      <Screen safeArea padding>
        <Text variant="h1">Profile</Text>
        <Text variant="body" color="secondary" style={{ marginTop: 16 }}>
          Profile content will be added here.
        </Text>
      </Screen>
    </Screen>
  );
};


