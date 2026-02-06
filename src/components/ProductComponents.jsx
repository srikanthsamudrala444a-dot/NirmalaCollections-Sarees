import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Rating } from './UI';

/**
 * Product Card Component
 * Displays a single product with image, name, price, and actions
 */
export const ProductCard = ({ product, onAddToCart }) => {
  const handleQuickView = () => {
    // Navigate to product details
    window.location.href = `/product/${product.id}`;
  };

  return (
    <Link to={`/product/${product.id}`}>
      <div className="card h-full overflow-hidden hover:shadow-xl transition-all cursor-pointer group">
        {/* Product Image */}
        <div className="relative w-full h-48 bg-gray-200 overflow-hidden mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-xl">❤️</span>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {product.name}
          </h3>

          <Rating rating={product.rating} reviews={product.reviews} />

          <div className="flex justify-between items-center pt-2">
            <span className="text-2xl font-bold text-primary-600">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={(e) => {
                e.preventDefault();
                handleQuickView();
              }}
              className="px-3 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 transition-colors"
            >
              View
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    reviews: PropTypes.number.isRequired,
  }).isRequired,
  onAddToCart: PropTypes.func,
};

/**
 * Category Card Component
 */
export const CategoryCard = ({ category }) => {
  return (
    <Link to={`/products?category=${category.id}`}>
      <div className="group relative overflow-hidden rounded-lg cursor-pointer h-64">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
          <div className="text-center text-white">
            <h3 className="text-3xl font-bold mb-2">{category.name}</h3>
            <p className="text-sm opacity-90">{category.description}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

CategoryCard.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
};

/**
 * Cart Item Component
 */
export const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
      {/* Product Image */}
      <Link to={`/product/${item.id}`} className="flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded"
        />
      </Link>

      {/* Product Details */}
      <div className="flex-1">
        <Link to={`/product/${item.id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-primary-600">
            {item.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-600">Size: {item.size}</p>
        <p className="text-lg font-bold text-primary-600">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>

      {/* Quantity Control */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQuantity(item.quantity - 1)}
          className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
        >
          −
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.quantity + 1)}
          className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
        >
          +
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={onRemove}
        className="ml-4 text-red-600 hover:text-red-800 font-semibold text-sm"
      >
        Remove
      </button>
    </div>
  );
};

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    size: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};
