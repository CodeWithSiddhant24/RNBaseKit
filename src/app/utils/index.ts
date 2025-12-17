// Debounce utilities
export {
  debounce,
  debounceWithCancel,
  throttle,
} from './debounce';
export type { DebouncedFunction } from './debounce';

// Logger utilities
export { logger, LogLevel } from './logger';
export type { LogEntry } from './logger';

// Permission utilities
export {
  PERMISSIONS,
  checkPermission,
  requestPermission,
  checkAndRequestPermission,
  requestMultiplePermissions,
  isPermissionGranted,
  isPermissionBlocked,
} from './permissions';
export type { Permission, PermissionStatus } from './permissions';

// Device utilities
export {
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
} from './device';
export type { DeviceInfo } from './device';

