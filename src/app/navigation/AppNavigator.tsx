import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { AppStackParamList } from './NavigationTypes';

const Stack = createNativeStackNavigator<AppStackParamList>();

/**
 * AppNavigator
 * @deprecated This navigator is deprecated. Use AppStack instead.
 * Main application stack navigator for authenticated users
 * Contains all screens accessible after authentication
 */
export const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerBackTitleVisible: false,
        animation: 'slide_from_right',
      }}
    >
      {/* HomeScreen has been migrated to AgendaScreen in AppStack */}
    </Stack.Navigator>
  );
};


