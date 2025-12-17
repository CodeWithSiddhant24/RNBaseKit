/**
 * App Barrel Export
 * Central export point for all app-level modules
 * 
 * This allows clean imports from a single location:
 * 
 * @example
 * ```typescript
 * // Instead of:
 * import { Button } from '@/app/components';
 * import { RootNavigator } from '@/app/navigation';
 * import { useTheme } from '@/app/theme';
 * 
 * // You can use:
 * import { Button, RootNavigator, useTheme } from '@/app';
 * ```
 */

// Components
export {
  Button,
  Input,
  Text,
  Screen,
  Loader,
  Card,
  Spacer,
  AppBar,
} from './components';

export type {
  ButtonProps,
  ButtonVariant,
  ButtonSize,
  InputProps,
  TextProps,
  TextVariant,
  TextColor,
  ScreenProps,
  LoaderProps,
  LoaderSize,
  CardProps,
  SpacerProps,
  SpacerSize,
  AppBarProps,
} from './components';

// Navigation
export {
  RootNavigator,
  AppStack,
  DrawerNavigator,
  AppNavigator,
  AuthNavigator,
} from './navigation';

export type {
  RootStackParamList,
  AuthStackParamList,
  AppStackParamList,
  AppTabParamList,
  DrawerParamList,
  RootStackScreenProps,
  AuthStackScreenProps,
  AppStackScreenProps,
  AppTabScreenProps,
  DrawerNavigatorScreenProps,
} from './navigation';

// Providers
export { AppProvider } from './providers';

// Services
export {
  apiClient,
  createCustomAxiosClient,
  setupInterceptors,
  setAuthLogout,
  ApiError,
  NetworkError,
  handleApiError,
  parseApiError,
  isApiError,
  isNetworkError,
  getErrorMessage,
  MMKVStorage,
  storage,
  createStorage,
  StorageKeys,
  networkMonitor,
} from './services';

export type {
  ApiErrorResponse,
  ApiSuccessResponse,
  TypedAxiosResponse,
  TypedAxiosError,
  TokenRefreshResponse,
} from './services';

// Store
export { useAppStore } from './store';

export type {
  AppStore,
  AppStoreState,
  AppStoreActions,
  Theme as AppStoreTheme,
} from './store';

// Theme
export {
  ThemeProvider,
  useTheme,
  lightTheme,
  darkTheme,
  colors,
  spacing,
  borderRadius,
  layout,
  typography,
  fontSize,
  fontWeight,
  lineHeight,
  fontFamily,
} from './theme';

export type {
  ThemeMode,
  LightTheme,
  DarkTheme,
  Theme,
} from './theme';

// Utils
export {
  debounce,
  debounceWithCancel,
  throttle,
  logger,
  LogLevel,
  PERMISSIONS,
  checkPermission,
  requestPermission,
  checkAndRequestPermission,
  requestMultiplePermissions,
  isPermissionGranted,
  isPermissionBlocked,
  getDeviceDimensions,
  isTablet,
  isEmulator,
  hasNotch,
  getDeviceId,
  getDeviceName,
  getSystemVersion,
  getAppVersion,
  getBuildNumber,
  getBundleId,
  getDeviceInfo,
  isIOS,
  isAndroid,
  getPlatformValue,
  formatFileSize,
} from './utils';

export type {
  DebouncedFunction,
  LogEntry,
  Permission,
  PermissionStatus,
  DeviceInfo,
} from './utils';

// Config
export { env, API_BASE_URL } from './config';
