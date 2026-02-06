import React, { useState, useEffect } from 'react';
import { Loader, ErrorMessage, EmptyState, Badge, Rating } from './UI';
import { useCart } from '../context/CartContext';
import PropTypes from 'prop-types';

/**
 * Hero Section Component
 */
export const HeroSection = ({ title, subtitle, backgroundImage, cta }) => {
  return (
    <div
      className="relative h-96 md:h-full rounded-lg overflow-hidden mb-12"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{title}</h1>
        <p className="text-lg md:text-2xl text-gray-100 mb-8 max-w-2xl">{subtitle}</p>
        {cta && <div>{cta}</div>}
      </div>
    </div>
  );
};

HeroSection.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  backgroundImage: PropTypes.string.isRequired,
  cta: PropTypes.node,
};

/**
 * Product Filter Component
 */
export const ProductFilter = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange,
  selectedPrice,
  onPriceChange,
  priceRange,
}) => {
  return (
    <div className="bg-white rounded-lg p-6 sticky top-24">
      <h3 className="text-xl font-bold mb-4">Filters</h3>

      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Category</h4>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === 'all'}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-4 h-4 text-primary-600"
            />
            <span className="ml-3 text-gray-700">All Products</span>
          </label>
          {categories.map((category) => (
            <label key={category.id} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={selectedCategory === category.id}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-4 h-4 text-primary-600"
              />
              <span className="ml-3 text-gray-700 capitalize">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Min: ${selectedPrice[0]}</label>
            <input
              type="range"
              min="0"
              max="500"
              value={selectedPrice[0]}
              onChange={(e) => onPriceChange([parseInt(e.target.value), selectedPrice[1]])}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Max: ${selectedPrice[1]}</label>
            <input
              type="range"
              min="0"
              max="500"
              value={selectedPrice[1]}
              onChange={(e) => onPriceChange([selectedPrice[0], parseInt(e.target.value)])}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

ProductFilter.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.object).isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  selectedPrice: PropTypes.arrayOf(PropTypes.number).isRequired,
  onPriceChange: PropTypes.func.isRequired,
  priceRange: PropTypes.arrayOf(PropTypes.number),
};

/**
 * Product Sort Component
 */
export const ProductSort = ({ sortBy, onSortChange }) => {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="sort" className="text-gray-700 font-medium">
        Sort by:
      </label>
      <select
        id="sort"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
      >
        <option value="newest">Newest</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
      </select>
    </div>
  );
};

ProductSort.propTypes = {
  sortBy: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
};

/**
 * Search Bar Component
 */
export const SearchBar = ({ onSearch, placeholder = 'Search products...' }) => {
  return (
    <div className="relative mb-6">
      <input
        type="text"
        placeholder={placeholder}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
      />
      <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">
        🔍
      </span>
    </div>
  );
};

SearchBar.propTypes = {
  onSearch: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

/**
 * Product Image Gallery Component
 */
export const ImageGallery = ({ mainImage, altImages = [] }) => {
  const [selectedImage, setSelectedImage] = useState(mainImage);

  const images = [mainImage, ...altImages];

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
        <img
          src={selectedImage}
          alt="Product"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnail Images */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(img)}
              className={`h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                selectedImage === img ? 'border-primary-600' : 'border-gray-300'
              }`}
            >
              <img src={img} alt={`thumbnail-${idx}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

ImageGallery.propTypes = {
  mainImage: PropTypes.string.isRequired,
  altImages: PropTypes.arrayOf(PropTypes.string),
};

/**
 * Size Selector Component
 */
export const SizeSelector = ({ sizes, selectedSize, onSizeChange, disabled = false }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        Select Size
      </label>
      <div className="grid grid-cols-4 gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSizeChange(size)}
            disabled={disabled}
            className={`py-2 px-3 rounded-lg border-2 font-semibold transition-all ${
              selectedSize === size
                ? 'border-primary-600 bg-primary-50 text-primary-600'
                : 'border-gray-300 text-gray-700 hover:border-primary-300'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
};

SizeSelector.propTypes = {
  sizes: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedSize: PropTypes.string,
  onSizeChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

/**
 * Quantity Selector Component
 */
export const QuantitySelector = ({ quantity, onQuantityChange, max = 10 }) => {
  return (
    <div className="flex items-center gap-4">
      <label className="text-sm font-semibold text-gray-700">Quantity:</label>
      <div className="flex items-center border border-gray-300 rounded-lg">
        <button
          onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
          className="px-4 py-2 hover:bg-gray-100 transition-colors font-bold"
        >
          −
        </button>
        <input
          type="number"
          value={quantity}
          onChange={(e) => onQuantityChange(Math.min(max, Math.max(1, parseInt(e.target.value) || 1)))}
          className="w-16 text-center border-l border-r border-gray-300 py-2 focus:outline-none"
          min="1"
          max={max}
        />
        <button
          onClick={() => onQuantityChange(Math.min(max, quantity + 1))}
          className="px-4 py-2 hover:bg-gray-100 transition-colors font-bold"
        >
          +
        </button>
      </div>
    </div>
  );
};

QuantitySelector.propTypes = {
  quantity: PropTypes.number.isRequired,
  onQuantityChange: PropTypes.func.isRequired,
  max: PropTypes.number,
};

/**
 * Order Summary Component
 */
export const OrderSummary = ({ subtotal, tax, total, itemCount, isCheckout = false }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
      <h3 className="text-xl font-bold mb-4">Order Summary</h3>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between">
          <span className="text-gray-600">Items ({itemCount})</span>
          <span className="font-semibold">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Tax (10%)</span>
          <span className="font-semibold">${tax.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-300 pt-3 flex justify-between">
          <span className="font-bold text-lg">Total</span>
          <span className="font-bold text-lg text-primary-600">${total.toFixed(2)}</span>
        </div>
      </div>

      {!isCheckout && (
        <button className="w-full btn-primary">
          Proceed to Checkout
        </button>
      )}
    </div>
  );
};

OrderSummary.propTypes = {
  subtotal: PropTypes.number.isRequired,
  tax: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  itemCount: PropTypes.number.isRequired,
  isCheckout: PropTypes.bool,
};
