/**
 * Permissions Utility
 * Handle device permissions using react-native-permissions
 */

import { Platform, Linking, Alert } from 'react-native';
import type {
  Permission,
  PermissionStatus,
  RESULTS,
} from 'react-native-permissions';

// Re-export types for convenience
export type { Permission, PermissionStatus } from 'react-native-permissions';

export const PERMISSIONS = {
  // Camera
  CAMERA: Platform.select({
    ios: 'ios.permission.CAMERA' as Permission,
    android: 'android.permission.CAMERA' as Permission,
  }),

  // Photo Library
  PHOTO_LIBRARY: Platform.select({
    ios: 'ios.permission.PHOTO_LIBRARY' as Permission,
    android: 'android.permission.READ_MEDIA_IMAGES' as Permission,
  }),

  // Location
  LOCATION_WHEN_IN_USE: Platform.select({
    ios: 'ios.permission.LOCATION_WHEN_IN_USE' as Permission,
    android: 'android.permission.ACCESS_FINE_LOCATION' as Permission,
  }),

  LOCATION_ALWAYS: Platform.select({
    ios: 'ios.permission.LOCATION_ALWAYS' as Permission,
    android: 'android.permission.ACCESS_BACKGROUND_LOCATION' as Permission,
  }),

  // Notifications
  NOTIFICATIONS: Platform.select({
    ios: 'ios.permission.NOTIFICATIONS' as Permission,
    android: 'android.permission.POST_NOTIFICATIONS' as Permission,
  }),

  // Contacts
  CONTACTS: Platform.select({
    ios: 'ios.permission.CONTACTS' as Permission,
    android: 'android.permission.READ_CONTACTS' as Permission,
  }),

  // Microphone
  MICROPHONE: Platform.select({
    ios: 'ios.permission.MICROPHONE' as Permission,
    android: 'android.permission.RECORD_AUDIO' as Permission,
  }),

  // Storage
  STORAGE: Platform.select({
    ios: undefined,
    android: 'android.permission.READ_EXTERNAL_STORAGE' as Permission,
  }),
} as const;

export interface PermissionRequestOptions {
  title?: string;
  message?: string;
  buttonPositive?: string;
  buttonNegative?: string;
  onDenied?: () => void;
  onBlocked?: () => void;
}

/**
 * Check permission status
 */
export async function checkPermission(
  permission: Permission
): Promise<PermissionStatus> {
  try {
    const { check } = await import('react-native-permissions');
    return await check(permission);
  } catch (error) {
    console.error('Error checking permission:', error);
    return 'unavailable' as PermissionStatus;
  }
}

/**
 * Request permission
 */
export async function requestPermission(
  permission: Permission
): Promise<PermissionStatus> {
  try {
    const { request } = await import('react-native-permissions');
    return await request(permission);
  } catch (error) {
    console.error('Error requesting permission:', error);
    return 'denied' as PermissionStatus;
  }
}

/**
 * Check and request permission with user-friendly flow
 */
export async function checkAndRequestPermission(
  permission: Permission,
  options?: PermissionRequestOptions
): Promise<PermissionStatus> {
  const status = await checkPermission(permission);

  if (status === 'granted') {
    return status;
  }

  if (status === 'blocked' || status === 'denied') {
    if (options?.onBlocked && status === 'blocked') {
      options.onBlocked();
      return status;
    }

    if (status === 'blocked') {
      // Show alert to open settings
      Alert.alert(
        options?.title || 'Permission Required',
        options?.message ||
          'This permission is required. Please enable it in settings.',
        [
          {
            text: options?.buttonNegative || 'Cancel',
            style: 'cancel',
            onPress: options?.onDenied,
          },
          {
            text: options?.buttonPositive || 'Open Settings',
            onPress: () => Linking.openSettings(),
          },
        ]
      );
      return status;
    }

    // Request permission
    const requestStatus = await requestPermission(permission);

    if (requestStatus === 'denied' && options?.onDenied) {
      options.onDenied();
    }

    return requestStatus;
  }

  return status;
}

/**
 * Request multiple permissions
 */
export async function requestMultiplePermissions(
  permissions: Permission[]
): Promise<Record<Permission, PermissionStatus>> {
  try {
    const { requestMultiple } = await import('react-native-permissions');
    return await requestMultiple(permissions);
  } catch (error) {
    console.error('Error requesting multiple permissions:', error);
    return {} as Record<Permission, PermissionStatus>;
  }
}

/**
 * Check if permission is granted
 */
export function isPermissionGranted(status: PermissionStatus): boolean {
  return status === 'granted';
}

/**
 * Check if permission is blocked (requires settings)
 */
export function isPermissionBlocked(status: PermissionStatus): boolean {
  return status === 'blocked';
}

