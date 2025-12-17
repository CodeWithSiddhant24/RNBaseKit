import React from 'react';
import { View, ViewProps, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme';

export type SpacerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';

export interface SpacerProps extends ViewProps {
  size?: SpacerSize;
  horizontal?: boolean;
  style?: ViewStyle;
}

/**
 * Spacer Component
 * Flexible spacing component with theme support
 */
export const Spacer: React.FC<SpacerProps> = ({
  size = 'md',
  horizontal = false,
  style,
  ...props
}) => {
  const { spacing } = useTheme();

  const spacingValue = spacing[size];

  const spacerStyle: ViewStyle = {
    [horizontal ? 'width' : 'height']: spacingValue,
  };

  return <View style={[spacerStyle, style]} {...props} />;
};

