import React from 'react';
import { StyleSheet } from 'react-native';
import { Screen, Text, Card, Spacer } from '../../../../app/components';
import { useTheme } from '../../../../app/theme';

/**
 * Forgot Password Screen
 * Password recovery screen
 */
export const ForgotPasswordScreen: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Screen
      scrollable
      safeArea
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Card variant="elevated" padding>
        <Text variant="h2" style={styles.title}>
          Forgot Password Screen
        </Text>
        <Spacer size="md" />
        <Text variant="body" color="secondary">
          Password recovery functionality will be implemented here.
        </Text>
      </Card>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    textAlign: 'center',
  },
});
