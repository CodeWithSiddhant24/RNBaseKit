import React from 'react';
import {
  View,
  ViewProps,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { useTheme } from '../theme';

export interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'outlined' | 'elevated';
  padding?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

/**
 * Card Component
 * Reusable card component with theme support and variants
 */
export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = true,
  onPress,
  style,
  ...props
}) => {
  const { colors, spacing, borderRadius } = useTheme();

  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: borderRadius.lg,
      backgroundColor: colors.surface,
    };

    const variantStyles: Record<typeof variant, ViewStyle> = {
      default: {
        backgroundColor: colors.surface,
      },
      outlined: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
      },
      elevated: {
        backgroundColor: colors.surface,
        shadowColor: colors.black,
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      },
    };

    return {
      ...baseStyle,
      ...variantStyles[variant],
      ...(padding && { padding: spacing.md }),
    };
  };

  const content = (
    <View style={[getCardStyle(), style]} {...props}>
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={style}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

