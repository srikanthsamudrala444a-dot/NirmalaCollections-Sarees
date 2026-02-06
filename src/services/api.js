/**
 * API Service
 * Handles all HTTP requests to the NirmalaCollections backend API
 * Base URL: https://nirmala-collection-api.onrender.com/api
 */

import axios from 'axios';
import API_CONFIG from '../config/apiConfig';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor for logging
 */
apiClient.interceptors.request.use(
  (config) => {
    // Add authorization token if needed (future enhancement)
    // if (localStorage.getItem('token')) {
    //   config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
    // }
    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for error handling
 */
apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    const message = error.response?.data?.message || error.message || 'API Error';
    const status = error.response?.status;
    
    console.error(`API Error [${status}]:`, message);
    
    // Handle specific error cases
    if (status === 404) {
      console.error('Resource not found');
    } else if (status === 401) {
      console.error('Unauthorized - Authentication required');
      // Redirect to login or refresh token (future enhancement)
    } else if (status === 500) {
      console.error('Server error - Please try again later');
    }
    
    return Promise.reject({
      message,
      status,
      original: error,
    });
  }
);

/**
 * GET all products
 * @returns {Promise<Array>} Array of products
 */
export const getProducts = async () => {
  try {
    const response = await apiClient.get('/products');
    // Handle wrapped response {data: [...]} or direct array [...]
    const products = Array.isArray(response.data) ? response.data : response.data?.data || [];
    return products;
  } catch (error) {
    throw new Error(`Failed to fetch products: ${error.message}`);
  }
};

/**
 * GET product by ID
 * @param {string|number} id - Product ID
 * @returns {Promise<Object>} Single product object
 */
export const getProductById = async (id) => {
  try {
    if (!id) throw new Error('Product ID is required');
    const response = await apiClient.get(`/products/${id}`);
    // Handle wrapped response {data: {...}} or direct object {...}
    const product = response.data?.data || response.data;
    return product;
  } catch (error) {
    throw new Error(`Failed to fetch product: ${error.message}`);
  }
};

/**
 * POST create new product
 * @param {Object} productData - Product object with name, price, category, etc.
 * @returns {Promise<Object>} Created product with ID
 */
export const createProduct = async (productData) => {
  try {
    if (!productData || !productData.name || !productData.price) {
      throw new Error('Product name and price are required');
    }
    const response = await apiClient.post('/products', productData);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to create product: ${error.message}`);
  }
};

/**
 * PUT update existing product
 * @param {string|number} id - Product ID
 * @param {Object} productData - Updated product data
 * @returns {Promise<Object>} Updated product object
 */
export const updateProduct = async (id, productData) => {
  try {
    if (!id) throw new Error('Product ID is required');
    if (!productData) throw new Error('Product data is required');
    
    const response = await apiClient.put(`/products/${id}`, productData);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to update product: ${error.message}`);
  }
};

/**
 * DELETE product
 * @param {string|number} id - Product ID
 * @returns {Promise<Object>} Deletion confirmation
 */
export const deleteProduct = async (id) => {
  try {
    if (!id) throw new Error('Product ID is required');
    const response = await apiClient.delete(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to delete product: ${error.message}`);
  }
};

/**
 * Search products
 * @param {string} query - Search query
 * @returns {Promise<Array>} Array of matching products
 */
export const searchProducts = async (query) => {
  try {
    if (!query) return getProducts();
    const response = await apiClient.get('/products', {
      params: { search: query },
    });
    // Handle wrapped response {data: [...]} or direct array [...]
    const products = Array.isArray(response.data) ? response.data : response.data?.data || [];
    return products;
  } catch (error) {
    throw new Error(`Failed to search products: ${error.message}`);
  }
};

/**
 * Filter products by category
 * @param {string} category - Category name
 * @returns {Promise<Array>} Array of products in category
 */
export const getProductsByCategory = async (category) => {
  try {
    if (!category) return getProducts();
    const response = await apiClient.get('/products', {
      params: { category },
    });
    // Handle wrapped response {data: [...]} or direct array [...]
    const products = Array.isArray(response.data) ? response.data : response.data?.data || [];
    return products;
  } catch (error) {
    throw new Error(`Failed to fetch products by category: ${error.message}`);
  }
};

/**
 * Get health check - test API connectivity
 * @returns {Promise<Object>} Server status
 */
export const getHealthCheck = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    throw new Error(`API is unavailable: ${error.message}`);
  }
};

export default apiClient;
