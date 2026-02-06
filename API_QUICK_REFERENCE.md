# API Quick Reference

## 🚀 One-Minute Setup

1. **API is already configured!** Just run:
   ```bash
   npm install
   npm run dev
   ```

2. **API URL**: `https://nirmala-collection-api.onrender.com/api`

3. **Status**: Check `.env` file - currently set to `VITE_API_MODE=api`

---

## 📡 Most Common Functions

### Get All Products
```javascript
import { fetchProducts } from '@/services/productService';
const products = await fetchProducts();
```

### Get Single Product
```javascript
import { fetchProductById } from '@/services/productService';
const product = await fetchProductById(1);
```

### Search Products
```javascript
import { searchProductsApi } from '@/services/productService';
const results = await searchProductsApi('saree');
```

### Filter by Category
```javascript
import { getProductsByCategory } from '@/services/productService';
const products = await getProductsByCategory('traditional');
```

### Create Product (Admin)
```javascript
import { createNewProduct } from '@/services/productService';
const newProduct = await createNewProduct({
  name: "New Saree",
  price: 2999,
  category: "traditional",
  description: "...",
  image: "..."
});
```

### Update Product (Admin)
```javascript
import { updateExistingProduct } from '@/services/productService';
const updated = await updateExistingProduct(1, { price: 3499 });
```

### Delete Product (Admin)
```javascript
import { deleteExistingProduct } from '@/services/productService';
await deleteExistingProduct(1);
```

---

## ⚙️ Configuration

### File: `.env`
```env
VITE_API_MODE=api
VITE_API_URL=https://nirmala-collection-api.onrender.com/api
VITE_API_TIMEOUT=10000
```

### Switch to Mock Data (Offline)
```env
VITE_API_MODE=mock
```

---

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| GET | `/api/products?search=query` | Search products |
| GET | `/api/products?category=name` | Filter by category |
| GET | `/api/health` | Check API status |

---

## 📊 Response Format

```javascript
// Single Product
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

// Products Array
[
  { id: 1, name: "Saree 1", price: 2999, ... },
  { id: 2, name: "Saree 2", price: 3499, ... },
  ...
]
```

---

## ✅ Fallback Behavior

If API is down → Automatically uses mock data from `src/data/products.js`
No broken app! No empty screens!

---

## 🐛 Debugging

### See API logs in browser console
```
API Request: GET /api/products
API Response: 200 /api/products
Successfully fetched 12 products from API
```

### Test API directly
```bash
curl https://nirmala-collection-api.onrender.com/api/products
```

### Check if API is available
```javascript
import { testApiConnection } from '@/services/productService';
const isAvailable = await testApiConnection();
console.log(isAvailable ? '✅' : '⚠️');
```

---

## 📁 Key Files

```
src/
├── config/
│   └── apiConfig.js          ← API configuration
├── services/
│   ├── api.js                ← Axios HTTP client
│   └── productService.js     ← Business logic
├── data/
│   └── products.js           ← Mock data (fallback)
└── docs/
    └── API_EXAMPLES.jsx      ← Code examples
.env                          ← Environment variables
API_INTEGRATION.md            ← Full documentation
API_QUICK_REFERENCE.md        ← This file
```

---

## 🎯 Common Patterns

### In a Component
```javascript
import { useEffect, useState } from 'react';
import { fetchProducts } from '@/services/productService';

export default function MyComponent() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {products.map(p => <div key={p.id}>{p.name}</div>)}
    </div>
  );
}
```

---

## 💡 Pro Tips

1. **Always handle errors** - Network can fail anytime
2. **Show loading states** - Users need feedback
3. **Use try-catch** - Cleaner error handling
4. **Log API calls** - Helps with debugging
5. **Test offline** - Use mock mode for development

---

## 🆘 Need Help?

1. Check `API_INTEGRATION.md` for full documentation
2. See `src/docs/API_EXAMPLES.jsx` for code examples
3. Check browser console for error messages
4. Verify `.env` file configuration
5. Test API directly: https://nirmala-collection-api.onrender.com/api/products

---

**Everything is ready! Start coding! 🎉**
