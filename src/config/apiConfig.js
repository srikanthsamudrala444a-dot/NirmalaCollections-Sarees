/**
 * API Configuration
 * Manages API base URL and environment settings
 */

const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'https://nirmala-collection-api.onrender.com/api',
  timeout: import.meta.env.VITE_API_TIMEOUT || 10000,
  mode: import.meta.env.VITE_API_MODE || 'api', // 'api' or 'mock'
};

export default API_CONFIG;
