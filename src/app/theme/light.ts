import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';
import { borderRadius } from './spacing';
import { layout } from './spacing';

/**
 * Light Theme Configuration
 */
export const lightTheme = {
  colors: {
    // Background colors
    background: colors.white,
    surface: colors.gray[50],
    surfaceVariant: colors.gray[100],

    // Text colors
    text: colors.gray[900],
    textSecondary: colors.gray[600],
    textTertiary: colors.gray[500],
    textInverse: colors.white,

    // Primary colors
    primary: colors.primary[500],
    primaryLight: colors.primary[300],
    primaryDark: colors.primary[700],
    onPrimary: colors.white,

    // Secondary colors
    secondary: colors.secondary[500],
    secondaryLight: colors.secondary[300],
    secondaryDark: colors.secondary[700],
    onSecondary: colors.white,

    // Semantic colors
    success: colors.success[500],
    successLight: colors.success[300],
    successDark: colors.success[700],
    onSuccess: colors.white,

    error: colors.error[500],
    errorLight: colors.error[300],
    errorDark: colors.error[700],
    onError: colors.white,

    warning: colors.warning[500],
    warningLight: colors.warning[300],
    warningDark: colors.warning[700],
    onWarning: colors.white,

    info: colors.info[500],
    infoLight: colors.info[300],
    infoDark: colors.info[700],
    onInfo: colors.white,

    // Border and divider colors
    border: colors.gray[300],
    divider: colors.gray[200],

    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.5)',
    backdrop: 'rgba(0, 0, 0, 0.3)',

    // Input colors
    inputBackground: colors.gray[50],
    inputBorder: colors.gray[300],
    inputPlaceholder: colors.gray[500],

    // Base colors
    white: colors.white,
    black: colors.black,
    transparent: colors.transparent,
  },
  spacing,
  borderRadius,
  layout,
  typography,
} as const;

export type LightTheme = typeof lightTheme;

