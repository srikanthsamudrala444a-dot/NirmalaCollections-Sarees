/**
 * API Integration Guide & Examples
 * 
 * This file demonstrates how to use the API service in React components.
 * The project uses Axios for HTTP requests to the Render API.
 */

// ============================================
// Example 1: Fetch Products in a Component
// ============================================

import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/productService';

function ProductListExample() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Products ({products.length})</h1>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================
// Example 2: Fetch Single Product by ID
// ============================================

import { fetchProductById } from '../services/productService';

function ProductDetailsExample({ productId }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(productId);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      loadProduct();
    }
  }, [productId]);

  if (loading) return <div>Loading product...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} />
      <p>Price: ${product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}

// ============================================
// Example 3: Create New Product (Admin)
// ============================================

import { createNewProduct } from '../services/productService';

function CreateProductExample() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleCreateProduct = async (formData) => {
    try {
      setLoading(true);
      setError(null);
      
      const newProduct = await createNewProduct({
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        description: formData.description,
        image: formData.image,
        rating: 4.5,
      });

      setSuccess(true);
      console.log('Product created:', newProduct);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      handleCreateProduct(Object.fromEntries(formData));
    }}>
      <input name="name" placeholder="Product Name" required />
      <input name="price" type="number" placeholder="Price" required />
      <input name="category" placeholder="Category" required />
      <textarea name="description" placeholder="Description" />
      <input name="image" placeholder="Image URL" />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Product'}
      </button>
      
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {success && <p style={{ color: 'green' }}>Product created successfully!</p>}
    </form>
  );
}

// ============================================
// Example 4: Update Product (Admin)
// ============================================

import { updateExistingProduct } from '../services/productService';

async function handleUpdateProduct(productId, updatedData) {
  try {
    const updated = await updateExistingProduct(productId, updatedData);
    console.log('Product updated:', updated);
    return updated;
  } catch (error) {
    console.error('Update failed:', error.message);
  }
}

// ============================================
// Example 5: Delete Product (Admin)
// ============================================

import { deleteExistingProduct } from '../services/productService';

async function handleDeleteProduct(productId) {
  try {
    const result = await deleteExistingProduct(productId);
    console.log('Product deleted:', result);
    return result;
  } catch (error) {
    console.error('Delete failed:', error.message);
  }
}

// ============================================
// Example 6: Search Products
// ============================================

import { searchProductsApi } from '../services/productService';

function SearchExample() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    const searchQuery = e.target.value;
    setQuery(searchQuery);

    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      const products = await searchProductsApi(searchQuery);
      setResults(products);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={handleSearch}
      />
      
      {loading && <p>Searching...</p>}
      
      {results.map(product => (
        <div key={product.id}>
          <p>{product.name} - ${product.price}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================
// Example 7: Filter by Category
// ============================================

import { getProductsByCategory } from '../services/productService';

function CategoryFilterExample() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);

  const handleCategoryChange = async (selectedCategory) => {
    setCategory(selectedCategory);
    
    try {
      setLoading(true);
      const data = await getProductsByCategory(selectedCategory);
      setProducts(data);
    } catch (error) {
      console.error('Filter failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <select onChange={(e) => handleCategoryChange(e.target.value)}>
        <option value="all">All Categories</option>
        <option value="traditional">Traditional Sarees</option>
        <option value="casual">Casual Dresses</option>
      </select>
      
      {loading && <p>Loading...</p>}
      
      <ul>
        {products.map(product => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}

// ============================================
// Example 8: Test API Connection
// ============================================

import { testApiConnection } from '../services/productService';

async function checkApiStatus() {
  const isAvailable = await testApiConnection();
  if (isAvailable) {
    console.log('✅ API is working');
  } else {
    console.log('⚠️ Using mock data (API unavailable)');
  }
}

// ============================================
// API Configuration
// ============================================

/*
The API is configured in .env file:

VITE_API_MODE=api                  # Set to 'api' or 'mock'
VITE_API_URL=https://nirmala-collection-api.onrender.com/api
VITE_API_TIMEOUT=10000

To switch between modes:

1. PRODUCTION (Live API):
   VITE_API_MODE=api

2. DEVELOPMENT (Mock Data):
   VITE_API_MODE=mock

The service automatically falls back to mock data if the API is unavailable.
*/

export {
  ProductListExample,
  ProductDetailsExample,
  CreateProductExample,
  handleUpdateProduct,
  handleDeleteProduct,
  SearchExample,
  CategoryFilterExample,
  checkApiStatus,
};
