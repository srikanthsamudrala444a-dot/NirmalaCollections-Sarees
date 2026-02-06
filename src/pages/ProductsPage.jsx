import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductComponents';
import {
  ProductFilter,
  ProductSort,
  SearchBar,
} from '../components/PageComponents';
import { Loader, EmptyState, ErrorMessage } from '../components/UI';
import {
  fetchProducts,
  filterByCategory,
  filterByPrice,
  searchProducts,
  sortProducts,
} from '../services/productService';
import { categories } from '../data/products';

/**
 * Products Listing Page Component
 * Displays all products with filters, sort, and search functionality
 */
export const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
  const [selectedPrice, setSelectedPrice] = useState([0, 500]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Load products on mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true);
        const data = await fetchProducts();
        setAllProducts(data);
        setError(null);
      } catch (err) {
        setError('Failed to load products. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = [...allProducts];

    // Apply category filter
    result = filterByCategory(result, selectedCategory === 'all' ? null : selectedCategory);

    // Apply price filter
    result = filterByPrice(result, selectedPrice[0], selectedPrice[1]);

    // Apply search
    if (searchQuery) {
      result = searchProducts(result, searchQuery);
    }

    // Apply sort
    result = sortProducts(result, sortBy);

    setFilteredProducts(result);
  }, [allProducts, selectedCategory, selectedPrice, searchQuery, sortBy]);

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Shop Our Collection</h1>
          <p className="text-gray-600">
            Browse our curated selection of premium clothing for the whole family
          </p>
        </div>

        {error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {isLoading ? (
          <Loader message="Loading products..." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <ProductFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedPrice={selectedPrice}
                onPriceChange={setSelectedPrice}
              />
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {/* Search and Sort */}
              <div className="mb-6 space-y-4">
                <SearchBar onSearch={setSearchQuery} />
                <ProductSort sortBy={sortBy} onSortChange={setSortBy} />
              </div>

              {/* Products Count */}
              <p className="text-gray-600 mb-4">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </p>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No Products Found"
                  message="Try adjusting your filters or search query to find what you're looking for."
                  action={
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                        setSelectedPrice([0, 500]);
                      }}
                      className="btn-primary"
                    >
                      Clear Filters
                    </button>
                  }
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
