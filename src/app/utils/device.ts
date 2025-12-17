/**
 * Device Utility
 * Get device information and capabilities
 */

import { Platform, Dimensions, PixelRatio } from 'react-native';

export interface DeviceInfo {
  platform: 'ios' | 'android' | 'web';
  platformVersion: string | number;
  deviceId: string;
  deviceName: string;
  systemName: string;
  systemVersion: string;
  appVersion: string;
  buildNumber: string;
  bundleId: string;
  isTablet: boolean;
  isEmulator: boolean;
  hasNotch: boolean;
  screenWidth: number;
  screenHeight: number;
  pixelRatio: number;
  fontScale: number;
}

/**
 * Get device dimensions
 */
export function getDeviceDimensions(): {
  width: number;
  height: number;
  scale: number;
  fontScale: number;
} {
  const { width, height } = Dimensions.get('window');
  return {
    width,
    height,
    scale: PixelRatio.get(),
    fontScale: PixelRatio.getFontScale(),
  };
}

/**
 * Check if device is tablet
 */
export async function isTablet(): Promise<boolean> {
  try {
    const DeviceInfo = await import('react-native-device-info');
    return DeviceInfo.isTablet();
  } catch {
    // Fallback: check by screen size
    const { width } = Dimensions.get('window');
    return width >= 768;
  }
}

/**
 * Check if device is emulator/simulator
 */
export async function isEmulator(): Promise<boolean> {
  try {
    const DeviceInfo = await import('react-native-device-info');
    return DeviceInfo.isEmulator();
  } catch {
    return false;
  }
}

/**
 * Check if device has notch
 */
export function hasNotch(): boolean {
  try {
    const { height, width } = Dimensions.get('window');
    // Simple heuristic: devices with notch typically have taller aspect ratios
    // This is a basic check; for accurate detection, use react-native-device-info
    return Platform.OS === 'ios' && (height / width > 2.1 || width / height > 2.1);
  } catch {
    return false;
  }
}

/**
 * Get device ID
 */
export async function getDeviceId(): Promise<string> {
  try {
    const DeviceInfo = await import('react-native-device-info');
    return DeviceInfo.getUniqueId();
  } catch {
    return 'unknown';
  }
}

/**
 * Get device name
 */
export async function getDeviceName(): Promise<string> {
  try {
    const DeviceInfo = await import('react-native-device-info');
    return DeviceInfo.getDeviceName();
  } catch {
    return Platform.OS === 'ios' ? 'iOS Device' : 'Android Device';
  }
}

/**
 * Get system version
 */
export async function getSystemVersion(): Promise<string> {
  try {
    const DeviceInfo = await import('react-native-device-info');
    return DeviceInfo.getSystemVersion();
  } catch {
    return Platform.Version.toString();
  }
}

/**
 * Get app version
 */
export async function getAppVersion(): Promise<string> {
  try {
    const DeviceInfo = await import('react-native-device-info');
    return DeviceInfo.getVersion();
  } catch {
    return '1.0.0';
  }
}

/**
 * Get build number
 */
export async function getBuildNumber(): Promise<string> {
  try {
    const DeviceInfo = await import('react-native-device-info');
    return DeviceInfo.getBuildNumber();
  } catch {
    return '1';
  }
}

/**
 * Get bundle ID
 */
export async function getBundleId(): Promise<string> {
  try {
    const DeviceInfo = await import('react-native-device-info');
    return DeviceInfo.getBundleId();
  } catch {
    return 'com.unknown.app';
  }
}

/**
 * Get comprehensive device info
 */
export async function getDeviceInfo(): Promise<DeviceInfo> {
  const dimensions = getDeviceDimensions();
  const [isTabletDevice, isEmulatorDevice, deviceId, deviceName, systemVersion, appVersion, buildNumber, bundleId] =
    await Promise.all([
      isTablet(),
      isEmulator(),
      getDeviceId(),
      getDeviceName(),
      getSystemVersion(),
      getAppVersion(),
      getBuildNumber(),
      getBundleId(),
    ]);

  return {
    platform: Platform.OS as 'ios' | 'android',
    platformVersion: Platform.Version,
    deviceId,
    deviceName,
    systemName: Platform.OS,
    systemVersion,
    appVersion,
    buildNumber,
    bundleId,
    isTablet: isTabletDevice,
    isEmulator: isEmulatorDevice,
    hasNotch: hasNotch(),
    screenWidth: dimensions.width,
    screenHeight: dimensions.height,
    pixelRatio: dimensions.scale,
    fontScale: dimensions.fontScale,
  };
}

/**
 * Check if device is iOS
 */
export function isIOS(): boolean {
  return Platform.OS === 'ios';
}

/**
 * Check if device is Android
 */
export function isAndroid(): boolean {
  return Platform.OS === 'android';
}

/**
 * Get platform-specific value
 */
export function getPlatformValue<T>(iosValue: T, androidValue: T): T {
  return Platform.OS === 'ios' ? iosValue : androidValue;
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

