import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ImageGallery,
  SizeSelector,
  QuantitySelector,
  OrderSummary,
} from '../components/PageComponents';
import { Loader, ErrorMessage, SuccessMessage, Rating, Badge } from '../components/UI';
import { useCart } from '../context/CartContext';
import { fetchProductById } from '../services/productService';
import { ProductCard } from '../components/ProductComponents';
import { products } from '../data/products';

/**
 * Product Details Page Component
 * Displays detailed product information with image gallery,
 * size and quantity selection, and add to cart functionality
 */
export const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  // Load product details
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setIsLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
        setSelectedSize(data.sizes[0] || '');

        // Load related products from same category
        const related = products
          .filter((p) => p.category === data.category && p.id !== data.id)
          .slice(0, 4);
        setRelatedProducts(related);

        setError(null);
      } catch (err) {
        setError('Product not found. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size');
      return;
    }

    addToCart(product, quantity, selectedSize);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    setQuantity(1);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => navigate('/cart'), 1500);
  };

  if (isLoading) {
    return <Loader message="Loading product details..." />;
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ErrorMessage
          message={error || 'Product not found'}
          onRetry={() => navigate('/products')}
        />
      </div>
    );
  }

  const productSubtotal = product.price * quantity;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <button onClick={() => navigate('/products')} className="hover:text-primary-600">
            Products
          </button>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-semibold">{product.name}</span>
        </div>

        {showSuccess && (
          <SuccessMessage
            message="Product added to cart successfully!"
            onClose={() => setShowSuccess(false)}
          />
        )}

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Image Gallery */}
          <div>
            <ImageGallery mainImage={product.image} />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title and Rating */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <Rating rating={product.rating} reviews={product.reviews} />
            </div>

            {/* Price */}
            <div className="border-t border-b border-gray-200 py-4">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                ${product.price.toFixed(2)}
              </div>
              <p className="text-gray-600">Free shipping on orders over $50</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <h3 className="font-bold text-gray-900 mb-3">Colors</h3>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <Badge key={color} variant="primary">
                      {color}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            <SizeSelector
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSizeChange={setSelectedSize}
            />

            {/* Quantity Selector */}
            <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />

            {/* Add to Cart Buttons */}
            <div className="space-y-3">
              <button onClick={handleAddToCart} className="w-full btn-primary text-lg py-3">
                Add to Cart
              </button>
              <button onClick={handleBuyNow} className="w-full btn-secondary text-lg py-3">
                Buy Now
              </button>
            </div>

            {/* Product Benefits */}
            <div className="bg-primary-50 rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">✓</span>
                <span className="text-gray-700">High-quality materials</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">✓</span>
                <span className="text-gray-700">30-day easy returns</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">✓</span>
                <span className="text-gray-700">Secure checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="section-title mb-8">Related Products</h2>
            <div className="product-grid">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
