import React from 'react';
import { ActivityIndicator, View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme';

export type LoaderSize = 'small' | 'large';

export interface LoaderProps {
  size?: LoaderSize;
  color?: string;
  fullScreen?: boolean;
  style?: ViewStyle;
}

/**
 * Loader Component
 * Loading indicator with theme support
 */
export const Loader: React.FC<LoaderProps> = ({
  size = 'large',
  color,
  fullScreen = false,
  style,
}) => {
  const { colors } = useTheme();

  const loaderColor = color || colors.primary;

  if (fullScreen) {
    return (
      <View style={[styles.fullScreen, { backgroundColor: colors.background }, style]}>
        <ActivityIndicator size={size} color={loaderColor} />
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={loaderColor} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

