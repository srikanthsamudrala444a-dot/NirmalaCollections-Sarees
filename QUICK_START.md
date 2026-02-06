# 🚀 Quick Start Guide - Nirmala Collections

## ⏱️ 30 Second Setup

### 1. Navigate to Project
```bash
cd "/Users/srikanthsamudrala/NirmalaCollections&Sarees"
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Visit: **http://localhost:5173/**

✅ **That's it! Your e-commerce website is live!**

---

## 🎯 What You Can Do Right Now

### Explore Features:
- 📱 **Home Page**: Beautiful hero banner with featured products
- 🛍️ **Shop**: Browse all products with search & filters
- 🔍 **Search**: Find products by name (try "dress")
- 🎚️ **Filter**: By category, price range
- 📊 **Sort**: By price, rating, newest
- 👕 **Product Details**: View sizes, colors, ratings, related items
- 🛒 **Add to Cart**: Add items with size & quantity selection
- 💳 **Checkout**: Complete order form with validation
- 💾 **Persistence**: Cart saved in browser (refresh the page!)

---

## 📂 Project Structure at a Glance

```
src/
├── pages/          ← All pages (Home, Products, Cart, Checkout)
├── components/     ← Reusable components (Navbar, ProductCard, etc.)
├── context/        ← Cart state management (CartContext)
├── services/       ← Product filtering, search, storage
├── data/           ← Mock products & categories
└── App.jsx         ← Main app with routing
```

---

## 🎨 Customization Examples

### Change Colors
Edit `tailwind.config.js` - all colors in theme object

### Add Products
Edit `src/data/products.js` - add to products array

### Modify Layout
Edit component files in `src/components/`

---

## 🔗 Key Routes

| URL | Page |
|-----|------|
| `/` | Home |
| `/products` | All Products |
| `/products?category=women` | Women Only |
| `/product/1` | Product Details |
| `/cart` | Shopping Cart |
| `/checkout` | Checkout |

---

## 📚 Available Commands

```bash
npm run dev      # Development server (port 5173)
npm run build    # Production build
npm run preview  # Preview production build
```

---

## 💡 Key Features

✅ **Responsive Design** - Works on mobile, tablet, desktop  
✅ **Search & Filter** - Find products easily  
✅ **Shopping Cart** - Add/remove items, adjust quantities  
✅ **Persistent Cart** - Saves in browser LocalStorage  
✅ **Checkout** - Form with validation  
✅ **Modern UI** - Beautiful Tailwind CSS design  
✅ **Fast Performance** - Built with Vite  

---

## 🧪 Test It Out

### Try These:
1. ➕ Add a product to cart
2. 🔄 Refresh page (cart still there!)
3. 🔍 Search for "dress"
4. 💰 Filter by price $20-$50
5. 📱 Resize to mobile view
6. 🛒 Proceed to checkout

---

## 🚀 Next Steps

### To Deploy:
```bash
npm run build
# Upload dist/ folder to Vercel, Netlify, or GitHub Pages
```

### To Extend:
- Add more products to `src/data/products.js`
- Create new pages in `src/pages/`
- Customize colors in `tailwind.config.js`
- Connect real API backend
- Add user authentication
- Integrate payment gateway

---

## 📞 Need Help?

Check these files:
- `README.md` - Full documentation
- `PROJECT_SUMMARY.md` - Detailed feature breakdown
- `.github/copilot-instructions.md` - Development guidelines

---

## 🎉 Have Fun Building!

Your modern e-commerce website is ready to customize and deploy!

**Happy coding! 🚀**
