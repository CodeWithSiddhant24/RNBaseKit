import { Platform } from 'react-native';

/**
 * Font Families
 * Platform-specific font families
 */
export const fontFamily = {
  regular: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
  }) as string,
  medium: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
    default: 'System',
  }) as string,
  bold: Platform.select({
    ios: 'System',
    android: 'Roboto-Bold',
    default: 'System',
  }) as string,
  semiBold: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
    default: 'System',
  }) as string,
};

/**
 * Font Sizes
 * Typography scale based on 4px base
 */
export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 48,
} as const;

/**
 * Font Weights
 */
export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
};

/**
 * Line Heights
 * Line height multipliers for better readability
 */
export const lineHeight = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 32,
  xxl: 36,
  xxxl: 40,
  display: 56,
} as const;

/**
 * Typography Styles
 * Pre-defined text styles for common use cases
 */
export const typography = {
  h1: {
    fontSize: fontSize.xxxl,
    lineHeight: lineHeight.xxxl,
    fontFamily: fontFamily.bold,
    fontWeight: fontWeight.bold,
  },
  h2: {
    fontSize: fontSize.xxl,
    lineHeight: lineHeight.xxl,
    fontFamily: fontFamily.bold,
    fontWeight: fontWeight.bold,
  },
  h3: {
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
    fontFamily: fontFamily.semiBold,
    fontWeight: fontWeight.semiBold,
  },
  h4: {
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
    fontFamily: fontFamily.semiBold,
    fontWeight: fontWeight.semiBold,
  },
  body: {
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular,
  },
  bodySmall: {
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular,
  },
  caption: {
    fontSize: fontSize.xs,
    lineHeight: lineHeight.xs,
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular,
  },
  button: {
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontFamily: fontFamily.medium,
    fontWeight: fontWeight.medium,
  },
  label: {
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
    fontFamily: fontFamily.medium,
    fontWeight: fontWeight.medium,
  },
} as const;

