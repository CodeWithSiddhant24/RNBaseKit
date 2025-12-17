/**
 * Environment Configuration
 * Load environment variables for API configuration
 * 
 * For React Native, use react-native-config or similar
 * For now, using a simple config object
 */

const getEnvVar = (key: string, defaultValue?: string): string => {
  // In production, use react-native-config or similar
  // For now, return default or throw if required
  if (defaultValue) {
    return defaultValue;
  }
  throw new Error(`Missing required environment variable: ${key}`);
};

export const API_BASE_URL = 'https://dummyjson.com';

export const env = {
  API_BASE_URL: getEnvVar('API_BASE_URL', API_BASE_URL),
  API_TIMEOUT: parseInt(getEnvVar('API_TIMEOUT', '30000'), 10),
  // Add other env variables as needed
} as const;

