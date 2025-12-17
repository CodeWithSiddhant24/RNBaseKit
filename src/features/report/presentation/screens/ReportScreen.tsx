import React from 'react';
import { Screen, Text, AppBar } from '../../../../app/components';

/**
 * Report Screen
 * Displays reports and analytics view
 */
export const ReportScreen: React.FC = () => {
  return (
    <Screen safeArea={false} padding={false}>
      <AppBar />
      <Screen safeArea padding>
        <Text variant="h1">Report</Text>
      </Screen>
    </Screen>
  );
};

