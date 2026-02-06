import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItem, ProductCard } from '../components/ProductComponents';
import { OrderSummary } from '../components/PageComponents';
import { EmptyState } from '../components/UI';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

/**
 * Shopping Cart Page Component
 * Displays cart items, allows quantity adjustment and item removal,
 * shows order totals, and provides checkout option
 */
export const CartPage = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, subtotal, tax, total, itemCount } = useCart();

  // Get recommended products (not in cart)
  const cartIds = new Set(cart.map((item) => item.id));
  const recommendedProducts = products.filter((p) => !cartIds.has(p.id)).slice(0, 4);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

          <EmptyState
            title="Your Cart is Empty"
            message="Start shopping and add some items to your cart!"
            action={
              <Link to="/products" className="btn-primary">
                Continue Shopping
              </Link>
            }
          />

          {/* Recommended Products */}
          {recommendedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="section-title mb-8">Recommended for You</h2>
              <div className="product-grid">
                {recommendedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem
                key={`${item.id}-${item.size}`}
                item={item}
                onUpdateQuantity={(newQuantity) => {
                  if (newQuantity > 0) {
                    updateQuantity(item.id, item.size, newQuantity);
                  } else {
                    removeFromCart(item.id, item.size);
                  }
                }}
                onRemove={() => removeFromCart(item.id, item.size)}
              />
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg p-6 sticky top-24 shadow-md">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (10%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-300 pt-3 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg text-primary-600">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full btn-primary text-lg py-3 mb-3"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/products"
                className="block w-full btn-outline text-center text-lg py-3"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔒</span>
                <span>Secure checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🚚</span>
                <span>Free shipping on orders over $50</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">↩️</span>
                <span>30-day returns policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
