// Service functions for product operations
import * as apiService from './api';
import { products as mockProducts } from '../data/products';
import API_CONFIG from '../config/apiConfig';

/**
 * Fetch all products from API or mock data
 * Falls back to mock data if API is unavailable
 */
export const fetchProducts = async () => {
  // If in mock mode, use local data
  if (API_CONFIG.mode === 'mock') {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts);
      }, 300);
    });
  }

  // Try to fetch from API
  try {
    console.log('Fetching products from API...');
    const products = await apiService.getProducts();
    console.log(`Successfully fetched ${products.length} products from API`);
    return products;
  } catch (error) {
    console.warn('API fetch failed, falling back to mock data:', error.message);
    // Fallback to mock data
    return mockProducts;
  }
};

/**
 * Fetch a single product by ID from API or mock data
 * Falls back to mock data if API is unavailable
 */
export const fetchProductById = async (id) => {
  // If in mock mode, use local data
  if (API_CONFIG.mode === 'mock') {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === parseInt(id));
        if (product) {
          resolve(product);
        } else {
          reject(new Error('Product not found'));
        }
      }, 300);
    });
  }

  // Try to fetch from API
  try {
    console.log(`Fetching product ${id} from API...`);
    const product = await apiService.getProductById(id);
    console.log(`Successfully fetched product from API`);
    return product;
  } catch (error) {
    console.warn(`API fetch for product ${id} failed, falling back to mock data:`, error.message);
    // Fallback to mock data
    const product = mockProducts.find(p => p.id === parseInt(id));
    if (product) {
      return product;
    } else {
      throw new Error('Product not found');
    }
  }
};

/**
 * Create a new product via API
 * @param {Object} productData - Product data
 * @returns {Promise<Object>} Created product
 */
export const createNewProduct = async (productData) => {
  if (API_CONFIG.mode === 'mock') {
    throw new Error('Cannot create product in mock mode');
  }

  try {
    console.log('Creating product via API...');
    const product = await apiService.createProduct(productData);
    console.log('Product created successfully');
    return product;
  } catch (error) {
    throw new Error(`Failed to create product: ${error.message}`);
  }
};

/**
 * Update existing product via API
 * @param {string|number} id - Product ID
 * @param {Object} productData - Updated product data
 * @returns {Promise<Object>} Updated product
 */
export const updateExistingProduct = async (id, productData) => {
  if (API_CONFIG.mode === 'mock') {
    throw new Error('Cannot update product in mock mode');
  }

  try {
    console.log(`Updating product ${id} via API...`);
    const product = await apiService.updateProduct(id, productData);
    console.log('Product updated successfully');
    return product;
  } catch (error) {
    throw new Error(`Failed to update product: ${error.message}`);
  }
};

/**
 * Delete product via API
 * @param {string|number} id - Product ID
 * @returns {Promise<Object>} Deletion confirmation
 */
export const deleteExistingProduct = async (id) => {
  if (API_CONFIG.mode === 'mock') {
    throw new Error('Cannot delete product in mock mode');
  }

  try {
    console.log(`Deleting product ${id} via API...`);
    const result = await apiService.deleteProduct(id);
    console.log('Product deleted successfully');
    return result;
  } catch (error) {
    throw new Error(`Failed to delete product: ${error.message}`);
  }
};

/**
 * Search products via API
 * @param {string} query - Search query
 * @returns {Promise<Array>} Matching products
 */
export const searchProductsApi = async (query) => {
  if (API_CONFIG.mode === 'mock') {
    // Fallback to local search
    return searchProducts(mockProducts, query);
  }

  try {
    console.log(`Searching for products: "${query}"...`);
    const products = await apiService.searchProducts(query);
    return products;
  } catch (error) {
    console.warn('API search failed, using local search:', error.message);
    return searchProducts(mockProducts, query);
  }
};

/**
 * Get products by category via API
 * @param {string} category - Category name
 * @returns {Promise<Array>} Products in category
 */
export const getProductsByCategory = async (category) => {
  if (API_CONFIG.mode === 'mock') {
    // Fallback to local filter
    return filterByCategory(mockProducts, category);
  }

  try {
    console.log(`Fetching products in category: "${category}"...`);
    const products = await apiService.getProductsByCategory(category);
    return products;
  } catch (error) {
    console.warn('API category filter failed, using local filter:', error.message);
    return filterByCategory(mockProducts, category);
  }
};

/**
 * Test API connectivity
 * @returns {Promise<boolean>} Whether API is available
 */
export const testApiConnection = async () => {
  if (API_CONFIG.mode === 'mock') {
    return true;
  }

  try {
    await apiService.getHealthCheck();
    console.log('✅ API is available');
    return true;
  } catch (error) {
    console.warn('⚠️ API is not available:', error.message);
    return false;
  }
};

/**
 * Filter products by category
 */
export const filterByCategory = (products, category) => {
  if (!category || category === 'all') return products;
  return products.filter(p => p.category === category);
};

/**
 * Filter products by price range
 */
export const filterByPrice = (products, minPrice, maxPrice) => {
  return products.filter(p => p.price >= minPrice && p.price <= maxPrice);
};

/**
 * Search products by name or description
 */
export const searchProducts = (products, query) => {
  const lowerQuery = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Sort products
 */
export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  
  switch(sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.sort((a, b) => b.id - a.id);
    default:
      return sorted;
  }
};
