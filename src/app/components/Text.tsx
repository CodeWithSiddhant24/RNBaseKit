import React from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  TextStyle,
  StyleSheet,
  StyleProp,
} from 'react-native';
import { useTheme } from '../theme';

export type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body'
  | 'bodySmall'
  | 'caption'
  | 'button'
  | 'label';

export type TextColor = 'default' | 'secondary' | 'tertiary' | 'primary' | 'error' | 'success';

export interface TextProps extends Omit<RNTextProps, 'style'> {
  variant?: TextVariant;
  color?: TextColor;
  style?: StyleProp<TextStyle>;
}

/**
 * Text Component
 * Reusable text component with theme support and typography variants
 */
export const Text: React.FC<TextProps> = ({
  variant = 'body',
  color = 'default',
  style,
  children,
  ...props
}) => {
  const { colors, typography } = useTheme();

  const getTextColor = (): string => {
    const colorMap: Record<TextColor, string> = {
      default: colors.text,
      secondary: colors.textSecondary,
      tertiary: colors.textTertiary,
      primary: colors.primary,
      error: colors.error,
      success: colors.success,
    };
    return colorMap[color];
  };

  const getTypographyStyle = (): TextStyle => {
    return typography[variant];
  };

  return (
    <RNText
      style={[
        getTypographyStyle(),
        {
          color: getTextColor(),
        },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

