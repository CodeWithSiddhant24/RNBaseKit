import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { API_BASE_URL } from '../../config/env';
import { setupInterceptors } from './axios.interceptor';

/**
 * Default Axios Configuration
 */
const defaultConfig: AxiosRequestConfig = {
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
};

/**
 * Create Axios Instance
 * Creates a configured axios instance with interceptors
 * 
 * @param config - Optional custom configuration to override defaults
 * @returns Configured Axios instance with interceptors
 */
const createAxiosClient = (
  config?: AxiosRequestConfig
): AxiosInstance => {
  const client = axios.create({
    ...defaultConfig,
    ...config,
    headers: {
      ...defaultConfig.headers,
      ...config?.headers,
    },
  });

  // Setup interceptors
  setupInterceptors(client);

  return client;
};

/**
 * API Client Instance
 * Typed Axios instance for API calls
 * Use this for all API requests throughout the application
 */
export const apiClient = createAxiosClient();

/**
 * Create a new axios instance with custom config
 * Useful for different API endpoints or special cases
 * 
 * @param config - Custom configuration to override defaults
 * @returns Configured Axios instance with interceptors
 */
export const createCustomAxiosClient = (
  config: AxiosRequestConfig
): AxiosInstance => {
  return createAxiosClient(config);
};

