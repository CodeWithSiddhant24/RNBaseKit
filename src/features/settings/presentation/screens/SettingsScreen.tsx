import React from 'react';
import { Screen, Text, AppBar } from '../../../../app/components';

/**
 * Settings Screen
 * Displays app settings and preferences
 */
export const SettingsScreen: React.FC = () => {
  return (
    <Screen safeArea={false} padding={false}>
      <AppBar />
      <Screen safeArea padding>
        <Text variant="h1">Settings</Text>
        <Text variant="body" color="secondary" style={{ marginTop: 16 }}>
          Settings content will be added here.
        </Text>
      </Screen>
    </Screen>
  );
};

