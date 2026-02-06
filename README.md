# Nirmala Collections - E-Commerce Website

A modern, responsive e-commerce website for a clothing store built with React, Vite, and Tailwind CSS.

## 🎯 Features

### Core Features
- **Home Page**: Hero section, featured products, product categories
- **Product Listing**: Browse products with filters, search, and sort options
- **Product Details**: Detailed view with image gallery, size/color selection, ratings
- **Shopping Cart**: Add/remove items, adjust quantities, persistent storage
- **Checkout**: Order form with validation and confirmation
- **Responsive Design**: Mobile-first design works on all devices
- **🔌 Live API Integration**: Connected to production backend at https://nirmala-collection-api.onrender.com/api

### Advanced Features
- 🔍 **Search Functionality**: Find products by name or description
- 🎨 **Advanced Filters**: Filter by category, price range
- 📊 **Sorting Options**: Sort by price, rating, and newest
- 💾 **LocalStorage Persistence**: Cart data saved in browser
- 📱 **Mobile Menu**: Responsive navigation for all screen sizes
- ✨ **Loading States**: Professional loaders and error messages
- 🛍️ **Empty States**: Helpful messages when no results found
- 🔄 **Auto Fallback**: Uses mock data if API is unavailable
- 📡 **Full CRUD Operations**: Create, Read, Update, Delete products via API

## 🛠️ Tech Stack

- **Frontend**: React 18 with Hooks
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Context API
- **HTTP Client**: Axios
- **Data Validation**: PropTypes
- **Storage**: LocalStorage API
- **Backend API**: Render-deployed NirmalaCollections API

## 📡 API Integration

This project is integrated with a live production API:

```
🔗 Base URL: https://nirmala-collection-api.onrender.com/api
```

**Key Features:**
- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ Search and filter products
- ✅ Automatic fallback to mock data if API is unavailable
- ✅ Production-ready error handling
- ✅ Request/response logging
- ✅ Configurable via environment variables

**Quick Start with API:**
```javascript
import { fetchProducts } from '@/services/productService';

// Fetch all products (from API with fallback)
const products = await fetchProducts();

// Search products
import { searchProductsApi } from '@/services/productService';
const results = await searchProductsApi('saree');

// Get single product
import { fetchProductById } from '@/services/productService';
const product = await fetchProductById(1);
```

**Documentation:**
- 📖 See `API_INTEGRATION.md` for complete API documentation
- 🚀 See `API_QUICK_REFERENCE.md` for quick reference
- 💡 See `src/docs/API_EXAMPLES.jsx` for code examples

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.jsx           # Navbar & Footer
│   ├── UI.jsx               # Reusable UI components
│   ├── ProductComponents.jsx # Product & Cart items
│   └── PageComponents.jsx    # Page-specific components
├── pages/
│   ├── HomePage.jsx         # Home page
│   ├── ProductsPage.jsx     # Product listing
│   ├── ProductDetailsPage.jsx # Product details
│   ├── CartPage.jsx         # Shopping cart
│   ├── CheckoutPage.jsx     # Checkout form
│   └── NotFoundPage.jsx     # 404 page
├── context/
│   └── CartContext.jsx      # Cart state management
├── services/
│   ├── productService.js    # Product operations
│   └── storageService.js    # LocalStorage operations
├── data/
│   └── products.js          # Mock product data
└── index.css                # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd NirmalaCollections&Sarees
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 📝 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🎨 Customization

### Colors
Update Tailwind color theme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: { ... },
      secondary: { ... }
    }
  }
}
```

### Products
Edit mock products in `src/data/products.js`:
- Add/remove products
- Update prices, descriptions, images
- Modify categories

### Styling
- Global styles in `src/index.css`
- Tailwind utility classes for component styling
- Custom component styles using @apply directive

## 🔄 State Management

### Cart Context
The CartContext manages:
- Adding/removing items
- Updating quantities
- Calculating totals (subtotal, tax, total)
- Item count for cart badge
- LocalStorage synchronization

Usage:
```javascript
const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
```

## 📦 Component Examples

### ProductCard
```javascript
<ProductCard product={product} />
```

### SizeSelector
```javascript
<SizeSelector 
  sizes={['S', 'M', 'L', 'XL']} 
  selectedSize={size}
  onSizeChange={setSize}
/>
```

### OrderSummary
```javascript
<OrderSummary 
  subtotal={100} 
  tax={10} 
  total={110} 
  itemCount={5}
/>
```

## 🌟 Best Practices

1. **Reusable Components**: Small, focused components with clear props
2. **Prop Validation**: All components use PropTypes
3. **Responsive Design**: Mobile-first approach with Tailwind
4. **Error Handling**: Try-catch blocks and error UI components
5. **Loading States**: Show loaders during async operations
6. **Code Organization**: Logical folder structure and naming

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
vercel deploy
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop dist folder to Netlify
```

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 3000
```

### Cache Issues
```bash
# Clear npm cache and reinstall
npm cache clean --force
npm install
```

### Build Errors
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

## 🎯 Future Enhancements

- [ ] User authentication & accounts
- [ ] Wishlist functionality
- [ ] Product reviews & ratings
- [ ] Payment gateway integration
- [ ] Order history & tracking
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Analytics integration

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Made with ❤️ for Nirmala Collections**
