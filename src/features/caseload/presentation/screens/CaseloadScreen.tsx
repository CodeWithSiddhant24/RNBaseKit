import React from 'react';
import { Screen, Text, AppBar } from '../../../../app/components';

/**
 * Caseload Screen
 * Displays caseload management view
 */
export const CaseloadScreen: React.FC = () => {
  return (
    <Screen safeArea={false} padding={false}>
      <AppBar />
      <Screen safeArea padding>
        <Text variant="h1">Caseload</Text>
      </Screen>
    </Screen>
  );
};

