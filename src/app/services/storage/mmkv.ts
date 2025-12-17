import { MMKV } from 'react-native-mmkv';

/**
 * Storage Keys
 * Centralized key management for storage
 */
export const StorageKeys = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER_DATA: 'userData',
  THEME: 'theme',
  // Add more keys as needed
} as const;

/**
 * MMKV Storage Service
 * Fast, encrypted key-value storage for React Native
 * 
 * Usage:
 * const storage = new MMKVStorage();
 * storage.setString('key', 'value');
 * const value = storage.getString('key');
 * storage.setObject('user', { id: 1, name: 'John' });
 * const user = storage.getObject<User>('user');
 */
export class MMKVStorage {
  private storage: MMKV | null = null;
  private instanceId: string;
  private initializationError: Error | null = null;
  private hasShownWarning: boolean = false;

  constructor(instanceId?: string) {
    this.instanceId = instanceId || 'default-storage';
    // Don't initialize immediately - wait until first use
  }

  private initialize(): void {
    if (this.storage) {
      return; // Already initialized
    }

    if (this.initializationError) {
      // If we've already tried and failed, don't try again
      // For remote debugging errors, just return (don't throw)
      if (this.isRemoteDebuggingError(this.initializationError)) {
        return;
      }
      // For other errors, still throw
      throw this.initializationError;
    }

    // Wrap in a function to ensure error is fully caught before React Native logs it
    const createMMKVInstance = (): MMKV | null => {
      try {
        return new MMKV({
          id: this.instanceId,
          encryptionKey: undefined, // Optional: Add encryption key for sensitive data
        });
      } catch (error) {
        const err = error as Error;
        
        // Check if it's a remote debugging error
        if (this.isRemoteDebuggingError(err)) {
          // Set the error so we don't retry
          this.initializationError = err;
          // Only show warning once
          if (!this.hasShownWarning) {
            // Use console.warn instead of console.error to reduce visibility
            console.warn(
              '⚠️ MMKV cannot be used with remote debugging (Chrome DevTools).\n' +
              'Please disable remote debugging or use an on-device debugger (Flipper).\n' +
              'Storage operations will fail until debugging is disabled.'
            );
            this.hasShownWarning = true;
          }
          // Return null to indicate failure, but don't throw
          return null;
        } else {
          // For non-remote-debugging errors, set and throw
          this.initializationError = err;
          console.error('Error initializing MMKV storage:', err);
          throw err;
        }
      }
    };

    // Call the function and handle the result
    const instance = createMMKVInstance();
    if (instance) {
      this.storage = instance;
    }
    // If instance is null, it means remote debugging error - just return silently
  }

  private isRemoteDebuggingError(error: unknown): boolean {
    if (error instanceof Error) {
      return (
        error.message?.includes('not running on-device') ||
        error.message?.includes('JSI') ||
        error.message?.includes('remote debugger') ||
        error.message?.includes('TurboModules') ||
        error.message?.includes('NitroModules')
      );
    }
    return false;
  }

  private ensureStorage(): MMKV | null {
    if (this.storage) {
      return this.storage;
    }

    // If we've already tried and failed with a remote debugging error, return null
    if (this.initializationError && this.isRemoteDebuggingError(this.initializationError)) {
      return null;
    }

    // If we've already tried and failed with a non-remote-debugging error, throw it
    if (this.initializationError) {
      throw this.initializationError;
    }

    try {
      this.initialize();
      // After initialize(), if storage is still null, it means remote debugging error
      // (initialize() returns gracefully for remote debugging errors)
      return this.storage;
    } catch (error) {
      // This catch is for non-remote-debugging errors that initialize() throws
      throw error;
    }
  }

  /**
   * Set String Value
   * @param key - Storage key
   * @param value - String value to store
   */
  setString(key: string, value: string): void {
    const storage = this.ensureStorage();
    if (!storage) {
      // MMKV not available (e.g., remote debugging) - fail silently
      return;
    }
    try {
      storage.set(key, value);
    } catch (error) {
      console.error(`Error setting string for key "${key}":`, error);
      throw error;
    }
  }

  /**
   * Get String Value
   * @param key - Storage key
   * @returns String value or null if not found
   */
  getString(key: string): string | null {
    const storage = this.ensureStorage();
    if (!storage) {
      // MMKV not available (e.g., remote debugging) - return null
      return null;
    }
    try {
      const value = storage.getString(key);
      return value ?? null;
    } catch (error) {
      console.error(`Error getting string for key "${key}":`, error);
      return null;
    }
  }

  /**
   * Set Object Value
   * Automatically serializes object to JSON
   * @param key - Storage key
   * @param value - Object value to store
   */
  setObject<T extends Record<string, unknown>>(key: string, value: T): void {
    const storage = this.ensureStorage();
    if (!storage) {
      // MMKV not available (e.g., remote debugging) - fail silently
      return;
    }
    try {
      const jsonString = JSON.stringify(value);
      storage.set(key, jsonString);
    } catch (error) {
      console.error(`Error setting object for key "${key}":`, error);
      throw error;
    }
  }

  /**
   * Get Object Value
   * Automatically deserializes JSON to object
   * @param key - Storage key
   * @returns Object value or null if not found
   */
  getObject<T extends Record<string, unknown>>(key: string): T | null {
    const storage = this.ensureStorage();
    if (!storage) {
      // MMKV not available (e.g., remote debugging) - return null
      return null;
    }
    try {
      const jsonString = storage.getString(key);
      if (!jsonString) {
        return null;
      }
      return JSON.parse(jsonString) as T;
    } catch (error) {
      console.error(`Error getting object for key "${key}":`, error);
      return null;
    }
  }

  /**
   * Set Number Value
   * @param key - Storage key
   * @param value - Number value to store
   */
  setNumber(key: string, value: number): void {
    const storage = this.ensureStorage();
    if (!storage) {
      return; // MMKV not available - fail silently
    }
    try {
      storage.set(key, value);
    } catch (error) {
      console.error(`Error setting number for key "${key}":`, error);
      throw error;
    }
  }

  /**
   * Get Number Value
   * @param key - Storage key
   * @returns Number value or null if not found
   */
  getNumber(key: string): number | null {
    const storage = this.ensureStorage();
    if (!storage) {
      return null; // MMKV not available - return null
    }
    try {
      const value = storage.getNumber(key);
      return value ?? null;
    } catch (error) {
      console.error(`Error getting number for key "${key}":`, error);
      return null;
    }
  }

  /**
   * Set Boolean Value
   * @param key - Storage key
   * @param value - Boolean value to store
   */
  setBoolean(key: string, value: boolean): void {
    const storage = this.ensureStorage();
    if (!storage) {
      return; // MMKV not available - fail silently
    }
    try {
      storage.set(key, value);
    } catch (error) {
      console.error(`Error setting boolean for key "${key}":`, error);
      throw error;
    }
  }

  /**
   * Get Boolean Value
   * @param key - Storage key
   * @returns Boolean value or null if not found
   */
  getBoolean(key: string): boolean | null {
    const storage = this.ensureStorage();
    if (!storage) {
      return null; // MMKV not available - return null
    }
    try {
      const value = storage.getBoolean(key);
      return value ?? null;
    } catch (error) {
      console.error(`Error getting boolean for key "${key}":`, error);
      return null;
    }
  }

  /**
   * Check if key exists
   * @param key - Storage key
   * @returns True if key exists, false otherwise
   */
  contains(key: string): boolean {
    const storage = this.ensureStorage();
    if (!storage) {
      return false; // MMKV not available - return false
    }
    try {
      return storage.contains(key);
    } catch (error) {
      console.error(`Error checking key "${key}":`, error);
      return false;
    }
  }

  /**
   * Delete a specific key
   * @param key - Storage key to delete
   */
  delete(key: string): void {
    const storage = this.ensureStorage();
    if (!storage) {
      return; // MMKV not available - fail silently
    }
    try {
      storage.delete(key);
    } catch (error) {
      console.error(`Error deleting key "${key}":`, error);
      throw error;
    }
  }

  /**
   * Clear a specific key (alias for delete)
   * @param key - Storage key to clear
   */
  clearKey(key: string): void {
    this.delete(key);
  }

  /**
   * Delete multiple keys
   * @param keys - Array of keys to delete
   */
  deleteMultiple(keys: string[]): void {
    const storage = this.ensureStorage();
    if (!storage) {
      return; // MMKV not available - fail silently
    }
    try {
      keys.forEach((key) => storage.delete(key));
    } catch (error) {
      console.error('Error deleting multiple keys:', error);
      throw error;
    }
  }

  /**
   * Clear all storage
   * Removes all keys from storage
   */
  clear(): void {
    const storage = this.ensureStorage();
    if (!storage) {
      return; // MMKV not available - fail silently
    }
    try {
      storage.clearAll();
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }

  /**
   * Get all keys
   * @returns Array of all storage keys
   */
  getAllKeys(): string[] {
    const storage = this.ensureStorage();
    if (!storage) {
      return []; // MMKV not available - return empty array
    }
    try {
      return storage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }

  /**
   * Get storage size
   * @returns Total number of keys in storage
   */
  getSize(): number {
    return this.getAllKeys().length;
  }
}

/**
 * Default Storage Instance
 * Singleton instance for the default storage
 * Lazy initialization to avoid issues during module load and remote debugging
 */
let storageInstance: MMKVStorage | null = null;

/**
 * Get Default Storage Instance
 * Returns the singleton storage instance (lazy initialization)
 * The instance is only created on first access
 * 
 * @returns The default MMKVStorage singleton instance
 */
const getStorage = (): MMKVStorage => {
  if (!storageInstance) {
    storageInstance = new MMKVStorage();
  }
  return storageInstance;
};

/**
 * Default Storage Instance
 * Singleton storage instance - use this throughout the application
 * 
 * Note: The MMKVStorage wrapper is created at module load, but the underlying
 * MMKV instance is initialized lazily on first use. This prevents errors when
 * remote debugging is enabled.
 * 
 * @example
 * ```typescript
 * import { storage } from './services/storage';
 * 
 * // Store data
 * storage.setString('token', 'abc123');
 * storage.setObject('user', { id: 1, name: 'John' });
 * 
 * // Retrieve data
 * const token = storage.getString('token');
 * const user = storage.getObject<User>('user');
 * ```
 */
export const storage = getStorage();

/**
 * Create a new storage instance with custom ID
 * Useful for separating different storage contexts (e.g., user-specific storage)
 * 
 * @param instanceId - Unique identifier for the storage instance
 * @returns A new MMKVStorage instance with the specified ID
 * 
 * @example
 * const userStorage = createStorage('user-storage');
 * userStorage.setString('preference', 'value');
 */
export const createStorage = (instanceId: string): MMKVStorage => {
  return new MMKVStorage(instanceId);
};

