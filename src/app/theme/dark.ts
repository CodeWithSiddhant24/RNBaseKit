import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';
import { borderRadius } from './spacing';
import { layout } from './spacing';

/**
 * Dark Theme Configuration
 */
export const darkTheme = {
  colors: {
    // Background colors
    background: colors.gray[900],
    surface: colors.gray[800],
    surfaceVariant: colors.gray[700],

    // Text colors
    text: colors.gray[50],
    textSecondary: colors.gray[400],
    textTertiary: colors.gray[500],
    textInverse: colors.gray[900],

    // Primary colors
    primary: colors.primary[400],
    primaryLight: colors.primary[300],
    primaryDark: colors.primary[600],
    onPrimary: colors.gray[900],

    // Secondary colors
    secondary: colors.secondary[400],
    secondaryLight: colors.secondary[300],
    secondaryDark: colors.secondary[600],
    onSecondary: colors.gray[900],

    // Semantic colors
    success: colors.success[400],
    successLight: colors.success[300],
    successDark: colors.success[600],
    onSuccess: colors.gray[900],

    error: colors.error[400],
    errorLight: colors.error[300],
    errorDark: colors.error[600],
    onError: colors.gray[900],

    warning: colors.warning[400],
    warningLight: colors.warning[300],
    warningDark: colors.warning[600],
    onWarning: colors.gray[900],

    info: colors.info[400],
    infoLight: colors.info[300],
    infoDark: colors.info[600],
    onInfo: colors.gray[900],

    // Border and divider colors
    border: colors.gray[700],
    divider: colors.gray[800],

    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.7)',
    backdrop: 'rgba(0, 0, 0, 0.5)',

    // Input colors
    inputBackground: colors.gray[800],
    inputBorder: colors.gray[700],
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

export type DarkTheme = typeof darkTheme;

