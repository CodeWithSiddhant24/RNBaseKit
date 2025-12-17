// Import types first for use in union type
import type { LightTheme } from './light';
import type { DarkTheme } from './dark';

// Export components and hooks
export { ThemeProvider, useTheme } from './ThemeProvider';

// Export theme values
export { lightTheme } from './light';
export { darkTheme } from './dark';
export { colors } from './colors';
export { spacing, borderRadius, layout } from './spacing';
export {
  typography,
  fontSize,
  fontWeight,
  lineHeight,
  fontFamily,
} from './typography';

// Export types
export type { ThemeMode } from './ThemeProvider';
export type { LightTheme } from './light';
export type { DarkTheme } from './dark';

/**
 * Theme Type
 * Union type representing all theme configurations
 */
export type Theme = LightTheme | DarkTheme;
