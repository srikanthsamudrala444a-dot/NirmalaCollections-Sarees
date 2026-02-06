# API Architecture & Data Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      React Application                          │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Components (HomePage, ProductsPage, etc.)                  │ │
│  │  - Display data                                             │ │
│  │  - Handle user interactions                                │ │
│  │  - Manage local state with useState                        │ │
│  └──────────────────────┬───────────────────────────────────┘ │
│                         │                                      │
│                         ↓                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Service Layer (productService.js)                          │ │
│  │  - fetchProducts()                                          │ │
│  │  - fetchProductById(id)                                     │ │
│  │  - searchProductsApi(query)                                │ │
│  │  - getProductsByCategory(category)                          │ │
│  │  - createNewProduct()                                       │ │
│  │  - updateExistingProduct()                                  │ │
│  │  - deleteExistingProduct()                                  │ │
│  │  - Local: filterByPrice, searchProducts, sortProducts      │ │
│  └──────────────────────┬───────────────────────────────────┘ │
│                         │                                      │
│        ┌────────────────┼────────────────┐                    │
│        │ (Decision: API or Mock?)        │                    │
│        ↓                                  ↓                    │
│  ┌──────────────┐               ┌──────────────────────────┐ │
│  │ Mock Mode    │               │ API Mode                 │ │
│  │              │               │                          │ │
│  │ Uses local   │               │ Uses api.js              │ │
│  │ mock data    │               │ (Axios HTTP client)      │ │
│  │ from         │               │                          │ │
│  │ src/data/    │               │ Request interceptor:     │ │
│  │ products.js  │               │  - Add headers           │ │
│  │              │               │  - Log requests          │ │
│  │ Instant      │               │                          │ │
│  │ response     │               │ Response interceptor:    │ │
│  │ No network   │               │  - Handle errors         │ │
│  │              │               │  - Log responses         │ │
│  └──────────────┘               └────────────┬─────────────┘ │
│                                              │                │
│                                              ↓                │
│                        ┌─────────────────────────────────┐   │
│                        │ HTTP Request                    │   │
│                        │ (Axios)                         │   │
│                        │                                 │   │
│                        │ GET /api/products               │   │
│                        │ GET /api/products/:id           │   │
│                        │ POST /api/products              │   │
│                        │ PUT /api/products/:id           │   │
│                        │ DELETE /api/products/:id        │   │
│                        │ GET /api/products?search=query  │   │
│                        │ GET /api/products?category=cat  │   │
│                        └──────────────┬──────────────────┘   │
│                                       │                      │
└───────────────────────────────────────┼──────────────────────┘
                                        │
                                        │ (Network)
                                        ↓
┌─────────────────────────────────────────────────────────────────┐
│ Backend API (Render)                                            │
│ https://nirmala-collection-api.onrender.com/api                │
│                                                                 │
│ ┌──────────────────────────────────────────────────────────┐   │
│ │ API Endpoints                                            │   │
│ │  - /products (GET, POST)                                 │   │
│ │  - /products/:id (GET, PUT, DELETE)                      │   │
│ │  - Query params: search, category, etc.                  │   │
│ │  - /health (GET)                                         │   │
│ └────────────────────────┬─────────────────────────────────┘   │
│                          │                                      │
│                          ↓                                      │
│ ┌──────────────────────────────────────────────────────────┐   │
│ │ Database                                                 │   │
│ │  - Products table                                        │   │
│ │    - id, name, price, category                           │   │
│ │    - description, image, rating                          │   │
│ │  - Sarees & Dress collections                            │   │
│ └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow: Fetching Products

```
User opens ProductsPage
        │
        ↓
useState([products, setProducts])
        │
        ↓
useEffect(() => {
  fetchProducts()
        │
        ├─→ Check VITE_API_MODE in .env
        │
        ├─→ If 'mock': Use mockProducts from src/data/products.js
        │              Return immediately (300ms delay)
        │
        ├─→ If 'api':  Call api.js → getProducts()
        │              axios.get('/api/products')
        │              │
        │              ├─→ Request Interceptor logs request
        │              │   API Request: GET /api/products
        │              │
        │              ├─→ Sends HTTP GET to backend
        │              │   https://nirmala-collection-api.onrender.com/api/products
        │              │
        │              ├─→ Backend returns JSON array
        │              │   [{id:1, name:"Saree", price:2999}, ...]
        │              │
        │              └─→ Response Interceptor
        │                  API Response: 200 /api/products
        │                  Successfully fetched 12 products
        │
        └─→ setProducts(data)
              │
              ↓
        Component re-renders with products
        │
        ↓
        .map() over products and render ProductCards
}, []);
```

---

## Data Flow: Error Handling

```
fetchProducts()
    │
    ├─→ API_MODE = 'api'
    │   │
    │   └─→ api.js → getProducts()
    │       │
    │       ├─→ Try to fetch from https://...
    │       │
    │       ├─→ SUCCESS: Return products array
    │       │
    │       └─→ FAILURE:
    │           │
    │           ├─→ Network Error?
    │           │   └─→ Catch block in productService.js
    │           │       │
    │           │       └─→ console.warn('API fetch failed...')
    │           │           Return mockProducts (fallback)
    │           │
    │           ├─→ 404 Error?
    │           │   └─→ API Response Interceptor catches
    │           │       │
    │           │       └─→ console.error('Resource not found')
    │           │           Return mockProducts (fallback)
    │           │
    │           ├─→ 500 Error?
    │           │   └─→ API Response Interceptor catches
    │           │       │
    │           │       └─→ console.error('Server error...')
    │           │           Return mockProducts (fallback)
    │           │
    │           └─→ 401 Error?
    │               └─→ API Response Interceptor catches
    │                   │
    │                   └─→ console.error('Unauthorized...')
    │                       Return mockProducts (fallback)
    │
    └─→ API_MODE = 'mock'
        │
        └─→ Skip API entirely
            Use mockProducts from src/data/products.js
            Instant response


Result: Component always has data (API or mock)
        No broken screens!
        No error pages!
```

---

## Component Integration Example

```javascript
// src/pages/ProductsPage.jsx

import { fetchProducts, filterByCategory } from '@/services/productService';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        // This calls either API or mock data depending on VITE_API_MODE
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

  // Local filtering (client-side)
  const filtered = filterByCategory(products, selectedCategory);

  return (
    <div>
      <h1>Products</h1>
      <select onChange={(e) => setSelectedCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="traditional">Traditional Sarees</option>
        <option value="casual">Casual Dresses</option>
      </select>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      
      <div className="grid grid-cols-3">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
```

---

## API Request/Response Cycle

```
┌─ REQUEST ─────────────────────────────────────────┐
│                                                   │
│ URL: https://nirmala-collection-api.onrender.com/api/products
│ Method: GET                                       │
│ Headers: {                                        │
│   'Content-Type': 'application/json'             │
│ }                                                 │
│ Timeout: 10000ms                                 │
│                                                   │
│ Logged: "API Request: GET /api/products"         │
└───────────────────────────────────────────────────┘
                       │
                       │ (Network)
                       ↓
┌─ BACKEND PROCESSING ──────────────────────────────┐
│                                                   │
│ 1. Route: GET /api/products                      │
│ 2. Controller: productController.getAll()        │
│ 3. Database Query: SELECT * FROM products        │
│ 4. Serialize: Convert objects to JSON            │
│                                                   │
└───────────────────────────────────────────────────┘
                       │
                       │ (Network)
                       ↓
┌─ RESPONSE ────────────────────────────────────────┐
│                                                   │
│ Status: 200 OK                                   │
│ Headers: {                                        │
│   'Content-Type': 'application/json'             │
│   'Access-Control-Allow-Origin': '*'             │
│ }                                                 │
│ Body: [                                           │
│   {                                               │
│     "id": 1,                                      │
│     "name": "Traditional Saree",                  │
│     "price": 2999,                               │
│     "category": "traditional",                    │
│     "description": "Elegant traditional saree...",│
│     "image": "https://...",                       │
│     "rating": 4.5                                │
│   },                                              │
│   ...                                             │
│ ]                                                 │
│                                                   │
│ Logged: "API Response: 200 /api/products"        │
│         "Successfully fetched 12 products from API"│
└───────────────────────────────────────────────────┘
                       │
                       ↓
┌─ FRONTEND PROCESSING ─────────────────────────────┐
│                                                   │
│ 1. axios returns response object                 │
│ 2. Response interceptor: log message             │
│ 3. productService: return response.data          │
│ 4. Component: setProducts(data)                  │
│ 5. Component: re-render with new products       │
│                                                   │
└───────────────────────────────────────────────────┘
```

---

## Configuration Flow

```
.env File
│
├─ VITE_API_MODE=api
│  │
│  └─ Used by: productService.js
│     │
│     └─ Decides: Use API or mock data?
│
├─ VITE_API_URL=https://nirmala-collection-api.onrender.com/api
│  │
│  └─ Used by: apiConfig.js
│     │
│     └─ Loaded into: axios instance baseURL
│
└─ VITE_API_TIMEOUT=10000
   │
   └─ Used by: apiConfig.js
      │
      └─ Sets: How long to wait for response (ms)
         │
         └─ Before: Timeout error


Vite Auto-Loads .env
    │
    ├─ import.meta.env.VITE_API_MODE
    ├─ import.meta.env.VITE_API_URL
    └─ import.meta.env.VITE_API_TIMEOUT
```

---

## Error Handling & Fallback

```
API Call Attempt
    │
    ├─ Success (Status 200-299)
    │  │
    │  └─ Return API data
    │
    └─ Failure
       │
       ├─ Network Error (No internet)
       │  └─ productService catches
       │     └─ console.warn('API fetch failed...')
       │        └─ return mockProducts
       │
       ├─ 404 Error (Not Found)
       │  └─ Response interceptor catches
       │     └─ console.error('Resource not found')
       │        └─ productService catches
       │           └─ return mockProducts
       │
       ├─ 401 Error (Unauthorized)
       │  └─ Response interceptor catches
       │     └─ console.error('Unauthorized...')
       │        └─ productService catches
       │           └─ return mockProducts
       │
       ├─ 500 Error (Server Error)
       │  └─ Response interceptor catches
       │     └─ console.error('Server error...')
       │        └─ productService catches
       │           └─ return mockProducts
       │
       └─ Timeout (Taking too long)
          └─ Response interceptor catches
             └─ console.error('API Error...')
                └─ productService catches
                   └─ return mockProducts


Result: Users always see data (never blank/broken)
        ✅ Better user experience
        ✅ Resilient application
        ✅ Works offline too
```

---

## File Structure

```
src/
│
├── config/
│   └── apiConfig.js
│       │
│       └── Loads environment variables
│           - VITE_API_MODE
│           - VITE_API_URL
│           - VITE_API_TIMEOUT
│
├── services/
│   │
│   ├── api.js
│   │   │
│   │   ├── Creates axios instance
│   │   ├── Request interceptor (logging)
│   │   ├── Response interceptor (error handling)
│   │   │
│   │   └── Functions:
│   │       - getProducts()
│   │       - getProductById(id)
│   │       - createProduct(data)
│   │       - updateProduct(id, data)
│   │       - deleteProduct(id)
│   │       - searchProducts(query)
│   │       - getProductsByCategory(category)
│   │       - getHealthCheck()
│   │
│   └── productService.js
│       │
│       ├── Wraps api.js with business logic
│       ├── Implements fallback to mock data
│       │
│       ├── API Functions:
│       │   - fetchProducts()
│       │   - fetchProductById(id)
│       │   - createNewProduct(data)
│       │   - updateExistingProduct(id, data)
│       │   - deleteExistingProduct(id)
│       │   - searchProductsApi(query)
│       │   - getProductsByCategory(category)
│       │   - testApiConnection()
│       │
│       └── Local Functions:
│           - filterByCategory(products, category)
│           - filterByPrice(products, min, max)
│           - searchProducts(products, query)
│           - sortProducts(products, sortBy)
│
├── data/
│   └── products.js
│       │
│       └── Mock product data (fallback)
│           12 sample products
│
├── pages/
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   │   └── Uses: fetchProducts(), filterByCategory()
│   │
│   ├── ProductDetailsPage.jsx
│   │   └── Uses: fetchProductById()
│   │
│   ├── CartPage.jsx
│   │   └── Uses: Cart Context (localStorage)
│   │
│   └── CheckoutPage.jsx
│       └── Uses: Cart Context
│
└── components/
    └── All UI components
        │
        └── Can use any product service function
```

---

## Environment Variables

```
.env (Local Development)
├─ VITE_API_MODE=api
│  │
│  └─ Options: 'api' (use live) or 'mock' (use local)
│
├─ VITE_API_URL=https://nirmala-collection-api.onrender.com/api
│  │
│  └─ Change this to use different backend URL
│
└─ VITE_API_TIMEOUT=10000
   │
   └─ Milliseconds to wait before timeout


.env.example (Template)
└─ Checked into git (no secrets)


.env.production (For Deployment)
└─ Set on hosting platform
   - Netlify: Site Settings → Environment
   - Vercel: Project Settings → Environment Variables
   - GitHub Pages: Use secrets or workflow
```

---

## Summary

✅ **Clean Separation of Concerns**
- UI Components (React)
- Service Layer (productService.js)
- HTTP Client (api.js with Axios)
- Configuration (apiConfig.js)

✅ **Resilient Design**
- Automatic fallback to mock data
- Error handling at multiple levels
- Network error recovery
- Request/response logging

✅ **Production Ready**
- Environment-based configuration
- CORS handling
- Request timeouts
- Comprehensive error messages

✅ **Developer Friendly**
- Clear function names
- Detailed comments
- Logging for debugging
- Simple integration
- No breaking changes
