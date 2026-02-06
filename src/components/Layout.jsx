import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

/**
 * Navbar Component
 * Main navigation bar with logo, links, and cart icon
 */
export const Navbar = () => {
  const { itemCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-primary-600">👗</div>
            <span className="text-xl font-bold text-gray-900 hidden sm:inline">
              Nirmala Collections
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Shop
            </Link>
            <Link
              to="/products?category=women"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Women
            </Link>
            <Link
              to="/products?category=men"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Men
            </Link>
            <Link
              to="/products?category=kids"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Kids
            </Link>
          </div>

          {/* Cart Icon */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors font-medium"
          >
            <span className="text-2xl">🛒</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-2xl text-gray-700"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              to="/"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Shop All
            </Link>
            <Link
              to="/products?category=women"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Women
            </Link>
            <Link
              to="/products?category=men"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Men
            </Link>
            <Link
              to="/products?category=kids"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Kids
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

/**
 * Footer Component
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Nirmala Collections</h3>
            <p className="text-sm">
              Premium clothing for the modern family. Quality, style, and comfort in every piece.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-primary-400 transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-primary-400 transition-colors">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-bold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/products?category=women"
                  className="hover:text-primary-400 transition-colors"
                >
                  Women
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=men"
                  className="hover:text-primary-400 transition-colors"
                >
                  Men
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=kids"
                  className="hover:text-primary-400 transition-colors"
                >
                  Kids
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4 text-2xl">
              <a href="#" className="hover:text-primary-400 transition-colors">
                f
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                𝕏
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                📷
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                in
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          {/* Newsletter */}
          <div className="mb-8">
            <h4 className="text-white font-bold mb-4">Subscribe to Our Newsletter</h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-600"
              />
              <button className="px-6 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors font-medium">
                Subscribe
              </button>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm">
            <p>
              &copy; {currentYear} Nirmala Collections. All rights reserved. | Crafted with ❤️
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Import React for component hooks
import React from 'react';
