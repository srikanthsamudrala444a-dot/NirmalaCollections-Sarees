<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Nirmala Collections - E-Commerce Website

## Project Overview
This is a modern, responsive e-commerce website for a clothing store built with React, Vite, Tailwind CSS, React Router, and Context API.

## Architecture & Best Practices

### Folder Structure
- `src/components/` - Reusable UI components (Navbar, Footer, ProductCard, etc.)
- `src/pages/` - Page components (Home, Products, Cart, Checkout, etc.)
- `src/context/` - Global state management with Context API (CartContext)
- `src/services/` - Business logic and API calls (productService, storageService)
- `src/data/` - Mock data and constants
- `src/assets/` - Static assets (images, icons, etc.)

### Key Technologies
- **React 18**: UI library with hooks
- **Vite**: Fast build tool and dev server
- **React Router v6**: Client-side routing
- **Context API**: Global cart state management
- **Tailwind CSS**: Utility-first CSS framework
- **PropTypes**: Runtime prop validation
- **LocalStorage**: Cart persistence

### State Management
- **CartContext**: Manages global cart state with localStorage persistence
- Provides: `cart`, `addToCart()`, `removeFromCart()`, `updateQuantity()`, `clearCart()`, totals
- Uses: `useCart()` hook in components

### Component Guidelines
1. **Reusable Components**: Store in `components/` with clear prop interfaces
2. **Page Components**: Store in `pages/`, handle routing and page-specific logic
3. **Prop Validation**: Use PropTypes for all reusable components
4. **Responsive Design**: Mobile-first approach with Tailwind breakpoints
5. **Loading/Error States**: Use UI components (Loader, ErrorMessage)

### Code Style
- Use functional components with hooks
- Extract complex logic to custom hooks
- Use descriptive variable names
- Add comments for complex logic
- Keep components focused and single-responsibility

## Features Implemented

### Core Features
✓ Home Page with hero section, featured products, categories
✓ Product Listing with filters, search, and sort
✓ Product Details with image gallery, size/quantity selection
✓ Shopping Cart with localStorage persistence
✓ Checkout with form validation and order confirmation
✓ Responsive Navbar with mobile menu
✓ Footer with newsletter subscription

### Advanced Features
✓ Price range filtering
✓ Category filtering
✓ Search functionality
✓ Product sorting (price, rating, newest)
✓ Quantity adjustment in cart
✓ Order totals with tax calculation
✓ Related products recommendation
✓ Empty states and error handling
✓ Loading states for async operations

## Running the Project

### Development
```bash
npm install
npm run dev
```
Open http://localhost:5173

### Production Build
```bash
npm run build
npm run preview
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips
1. Use React.lazy() for large routes
2. Memoize expensive components with React.memo()
3. Use useCallback() for event handlers
4. Optimize images with proper sizing

## Future Enhancements
- User authentication and profile
- Wishlist functionality
- Product reviews and ratings
- Payment gateway integration
- Order history
- Admin dashboard
- Advanced analytics
