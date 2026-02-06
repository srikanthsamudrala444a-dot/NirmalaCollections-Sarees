# API Integration Documentation

## Overview

The Nirmala Collections e-commerce website is now integrated with the live backend API deployed on Render:

```
🔗 Base URL: https://nirmala-collection-api.onrender.com/api
```

This document provides complete information about the API integration, configuration, and usage.

---

## Table of Contents

1. [Configuration](#configuration)
2. [Architecture](#architecture)
3. [API Endpoints](#api-endpoints)
4. [Service Functions](#service-functions)
5. [Usage Examples](#usage-examples)
6. [Error Handling](#error-handling)
7. [Fallback Strategy](#fallback-strategy)
8. [Environment Variables](#environment-variables)
9. [Testing](#testing)

---

## Configuration

### Files Involved

| File | Purpose |
|------|---------|
| `.env` | Environment variables (API URL, mode, timeout) |
| `.env.example` | Example configuration template |
| `src/config/apiConfig.js` | API configuration loader |
| `src/services/api.js` | Axios HTTP client and API methods |
| `src/services/productService.js` | Business logic with API + mock fallback |

### Quick Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development
npm run dev

# 3. Open http://localhost:5173
```

The project automatically uses the live API. If it's unavailable, it falls back to mock data.

---

## Architecture

### Request Flow

```
React Component
    ↓
productService.js (Business Logic)
    ↓
    ├── API Mode: api.js (Axios + HTTP)
    │       ↓
    │   Live API (Render)
    │
    └── Mock Mode: Local Mock Data
```

### Service Layer

- **`api.js`**: Low-level HTTP client with Axios
  - Request/response interceptors
  - Error handling
  - Logging

- **`productService.js`**: High-level business logic
  - API integration with fallback
  - Data transformation
  - Search and filter logic

---

## API Endpoints

All endpoints respond with JSON data.

### 1. Get All Products

```
GET /api/products
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Traditional Saree",
    "price": 2999,
    "category": "traditional",
    "description": "...",
    "image": "...",
    "rating": 4.5
  },
  ...
]
```

**Usage:**
```javascript
import { fetchProducts } from '@/services/productService';

const products = await fetchProducts();
```

---

### 2. Get Product by ID

```
GET /api/products/:id
```

**Response:**
```json
{
  "id": 1,
  "name": "Traditional Saree",
  "price": 2999,
  "category": "traditional",
  "description": "Elegant traditional saree...",
  "image": "url...",
  "rating": 4.5,
  "sizes": ["S", "M", "L", "XL"],
  "inStock": true
}
```

**Usage:**
```javascript
import { fetchProductById } from '@/services/productService';

const product = await fetchProductById(1);
```

---

### 3. Create Product

```
POST /api/products
Content-Type: application/json

{
  "name": "New Saree",
  "price": 3499,
  "category": "traditional",
  "description": "Beautiful saree...",
  "image": "url...",
  "rating": 4.0
}
```

**Response:**
```json
{
  "id": 13,
  "name": "New Saree",
  "price": 3499,
  "category": "traditional",
  "description": "Beautiful saree...",
  "image": "url...",
  "rating": 4.0
}
```

**Usage:**
```javascript
import { createNewProduct } from '@/services/productService';

const newProduct = await createNewProduct({
  name: "New Saree",
  price: 3499,
  category: "traditional",
  description: "Beautiful saree...",
  image: "url...",
  rating: 4.0
});
```

---

### 4. Update Product

```
PUT /api/products/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "price": 3999
}
```

**Response:**
```json
{
  "id": 1,
  "name": "Updated Name",
  "price": 3999,
  ...
}
```

**Usage:**
```javascript
import { updateExistingProduct } from '@/services/productService';

const updated = await updateExistingProduct(1, {
  name: "Updated Name",
  price: 3999
});
```

---

### 5. Delete Product

```
DELETE /api/products/:id
```

**Response:**
```json
{
  "message": "Product deleted successfully",
  "id": 1
}
```

**Usage:**
```javascript
import { deleteExistingProduct } from '@/services/productService';

const result = await deleteExistingProduct(1);
```

---

### 6. Search Products

```
GET /api/products?search=saree
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Traditional Saree",
    "price": 2999,
    ...
  },
  ...
]
```

**Usage:**
```javascript
import { searchProductsApi } from '@/services/productService';

const results = await searchProductsApi('saree');
```

---

### 7. Filter by Category

```
GET /api/products?category=traditional
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Traditional Saree",
    "category": "traditional",
    ...
  },
  ...
]
```

**Usage:**
```javascript
import { getProductsByCategory } from '@/services/productService';

const products = await getProductsByCategory('traditional');
```

---

### 8. Health Check

```
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "message": "API is running"
}
```

**Usage:**
```javascript
import { testApiConnection } from '@/services/productService';

const isAvailable = await testApiConnection();
```

---

## Service Functions

### Available Functions in `productService.js`

```javascript
// Fetch all products
fetchProducts() → Promise<Array>

// Fetch single product
fetchProductById(id) → Promise<Object>

// Create new product (Admin)
createNewProduct(productData) → Promise<Object>

// Update product (Admin)
updateExistingProduct(id, productData) → Promise<Object>

// Delete product (Admin)
deleteExistingProduct(id) → Promise<Object>

// Search products
searchProductsApi(query) → Promise<Array>

// Filter by category
getProductsByCategory(category) → Promise<Array>

// Test API connectivity
testApiConnection() → Promise<boolean>

// Local filtering
filterByCategory(products, category) → Array

// Local searching
searchProducts(products, query) → Array

// Local sorting
sortProducts(products, sortBy) → Array

// Local price filtering
filterByPrice(products, minPrice, maxPrice) → Array
```

---

## Usage Examples

### Example 1: Display All Products

```javascript
import { useEffect, useState } from 'react';
import { fetchProducts } from '@/services/productService';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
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
      <h1>Products</h1>
      <div className="grid grid-cols-3">
        {products.map(product => (
          <div key={product.id} className="border p-4">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Example 2: Product Details Page

```javascript
import { useParams } from 'react-router-dom';
import { fetchProductById } from '@/services/productService';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProductById(id)
      .then(setProduct)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Not found</div>;

  return (
    <div>
      <img src={product.image} alt={product.name} />
      <h1>{product.name}</h1>
      <p className="text-2xl font-bold">${product.price}</p>
      <p>{product.description}</p>
      <button>Add to Cart</button>
    </div>
  );
}
```

### Example 3: Search Functionality

```javascript
import { useState } from 'react';
import { searchProductsApi } from '@/services/productService';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (value) => {
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const products = await searchProductsApi(value);
      setResults(products);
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
        onChange={(e) => handleSearch(e.target.value)}
      />
      {loading && <p>Searching...</p>}
      <ul>
        {results.map(product => (
          <li key={product.id}>{product.name} - ${product.price}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

## Error Handling

### Error Types

The API service handles multiple error scenarios:

```javascript
// Network error
{
  message: "Network Error",
  status: undefined,
  original: Error object
}

// 404 Not Found
{
  message: "Resource not found",
  status: 404,
  original: Error object
}

// 401 Unauthorized
{
  message: "Unauthorized - Authentication required",
  status: 401,
  original: Error object
}

// 500 Server Error
{
  message: "Server error - Please try again later",
  status: 500,
  original: Error object
}
```

### Error Handling Example

```javascript
import { fetchProducts } from '@/services/productService';

try {
  const products = await fetchProducts();
  // Use products
} catch (error) {
  // Automatically uses mock data fallback
  console.error('Error:', error.message);
  
  if (error.status === 404) {
    // Resource not found
  } else if (error.status === 500) {
    // Server error
  } else {
    // Network error or other
  }
}
```

---

## Fallback Strategy

The service automatically falls back to mock data if the API is unavailable:

```
API Call Attempt
    ↓
Success? → Use API Data
    ↓
Failure? → Use Mock Data
    ↓
Log Warning Message
```

### Benefits

- ✅ **Resilience**: App works even if API is down
- ✅ **Development**: Work offline with mock data
- ✅ **Testing**: Easy to test with predictable data
- ✅ **User Experience**: No complete page failures

### Example

```javascript
// Automatically falls back to mock data
const products = await fetchProducts();
// If API fails, you get mock products with a warning in console
```

---

## Environment Variables

### `.env` Configuration

```env
# API Mode: 'api' for live backend, 'mock' for local data
VITE_API_MODE=api

# Live API URL
VITE_API_URL=https://nirmala-collection-api.onrender.com/api

# Request timeout in milliseconds
VITE_API_TIMEOUT=10000
```

### Switching Modes

**For Production (Live API):**
```env
VITE_API_MODE=api
```

**For Development (Mock Data):**
```env
VITE_API_MODE=mock
```

---

## Testing

### Test API Connection

```javascript
import { testApiConnection } from '@/services/productService';

async function checkAPI() {
  const isAvailable = await testApiConnection();
  console.log(isAvailable ? '✅ API is working' : '⚠️ Using mock data');
}

checkAPI();
```

### Check Console Logs

The API service logs all requests and responses:

```
API Request: GET https://nirmala-collection-api.onrender.com/api/products
API Response: 200 https://nirmala-collection-api.onrender.com/api/products
Successfully fetched 12 products from API
```

### Monitor in Browser DevTools

1. Open **DevTools** (F12)
2. Go to **Network** tab
3. Make API calls and observe requests
4. Check **Console** for logs and errors

---

## Production Deployment

When deploying to production:

1. **Set environment variables** on your hosting platform (Netlify, Vercel, etc.)
2. **Use the live API URL**:
   ```
   VITE_API_URL=https://nirmala-collection-api.onrender.com/api
   ```
3. **Build the project**:
   ```bash
   npm run build
   ```
4. **Deploy the `dist` folder**

### Deployment Platforms

**Netlify:**
- Set environment variables in Site Settings → Build & Deploy → Environment
- Deploy `dist` folder

**Vercel:**
- Set environment variables in Project Settings → Environment Variables
- Connect GitHub repo and auto-deploy

**GitHub Pages:**
- Update `package.json` with your repo URL
- Run `npm run build` and push `dist` to `gh-pages` branch

---

## Troubleshooting

### Issue: "API is not available"

**Solution:**
1. Check if the API URL is correct
2. Check internet connection
3. Verify API is running: https://nirmala-collection-api.onrender.com/api/health
4. Check browser console for CORS errors
5. App will automatically use mock data

### Issue: Slow API response

**Solution:**
1. Increase `VITE_API_TIMEOUT` in `.env`
2. Check your internet speed
3. The Render free tier may have cold starts
4. Consider upgrading Render plan

### Issue: CORS errors in browser console

**Solution:**
1. This is expected if frontend and backend are on different domains
2. The backend should have CORS headers configured
3. Contact the API provider to enable CORS for your domain

---

## Future Enhancements

- [ ] Add authentication with JWT tokens
- [ ] Implement request caching
- [ ] Add retry logic for failed requests
- [ ] Add request queuing
- [ ] Implement pagination for products
- [ ] Add GraphQL support
- [ ] Add WebSocket for real-time updates
- [ ] Implement rate limiting

---

## Summary

✅ **Live API integrated and ready to use**
✅ **Fallback to mock data for reliability**
✅ **Production-ready error handling**
✅ **Full CRUD operations supported**
✅ **Search and filter capabilities**
✅ **Environment-based configuration**
✅ **Comprehensive logging**

You're all set! Start building awesome features with the API.

For detailed examples, see `src/docs/API_EXAMPLES.jsx`
