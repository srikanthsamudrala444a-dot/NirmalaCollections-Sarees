import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/PageComponents';
import { ProductCard, CategoryCard } from '../components/ProductComponents';
import { Loader } from '../components/UI';
import { fetchProducts } from '../services/productService';
import { categories } from '../data/products';

/**
 * Home Page Component
 * Displays hero section, featured products, and product categories
 */
export const HomePage = () => {
  const [products, setProducts] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data.slice(0, 4)); // Show first 4 products as featured
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading products:', error);
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title="Welcome to Nirmala Collections"
        subtitle="Discover the latest trends in fashion for the whole family"
        backgroundImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=400&fit=crop"
        cta={
          <Link
            to="/products"
            className="btn-primary"
          >
            Shop Now
          </Link>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Categories Section */}
        <section className="mb-16">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what you're looking for</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="mb-16">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Check out our latest and greatest picks</p>

          {isLoading ? (
            <Loader message="Loading featured products..." />
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              to="/products"
              className="btn-primary text-lg px-8 py-3"
            >
              View All Products
            </Link>
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Special Offer This Season!
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Get 20% off on your first order. Use code: WELCOME20
            </p>
            <Link
              to="/products"
              className="inline-block px-8 py-3 bg-white text-primary-600 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              Claim Offer
            </Link>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="mb-16">
          <h2 className="section-title text-center">Why Choose Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🚚',
                title: 'Free Shipping',
                description: 'Free shipping on orders over $50',
              },
              {
                icon: '🔒',
                title: 'Secure Payment',
                description: 'Your payment information is safe with us',
              },
              {
                icon: '↩️',
                title: 'Easy Returns',
                description: '30-day easy return policy',
              },
            ].map((feature, idx) => (
              <div key={idx} className="card text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
