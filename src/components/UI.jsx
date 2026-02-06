import PropTypes from 'prop-types';

/**
 * Loading spinner component for async operations
 */
export const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="text-center">
        <div className="inline-block">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-primary-600 rounded-full animate-spin"></div>
        </div>
        <p className="mt-4 text-gray-600 text-lg">{message}</p>
      </div>
    </div>
  );
};

Loader.propTypes = {
  message: PropTypes.string,
};

/**
 * Error message component
 */
export const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 my-4 rounded">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-red-700 font-semibold">Error</p>
          <p className="text-red-600 text-sm">{message}</p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="ml-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm font-medium"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
};

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
  onRetry: PropTypes.func,
};

/**
 * Success message component
 */
export const SuccessMessage = ({ message, onClose }) => {
  return (
    <div className="bg-green-50 border-l-4 border-green-500 p-4 my-4 rounded flex items-center justify-between">
      <div>
        <p className="text-green-700 font-semibold">Success</p>
        <p className="text-green-600 text-sm">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-green-600 hover:text-green-800 text-2xl"
        >
          &times;
        </button>
      )}
    </div>
  );
};

SuccessMessage.propTypes = {
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func,
};

/**
 * Empty state component
 */
export const EmptyState = ({ icon: Icon, title, message, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-6xl mb-4 text-gray-300">
        {Icon ? <Icon /> : '📦'}
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-center max-w-md mb-6">{message}</p>
      {action && (
        <div className="mt-4">{action}</div>
      )}
    </div>
  );
};

EmptyState.propTypes = {
  icon: PropTypes.elementType,
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  action: PropTypes.node,
};

/**
 * Badge component for displaying labels
 */
export const Badge = ({ children, variant = 'primary', size = 'md' }) => {
  const baseClasses = 'inline-block rounded-full font-semibold';
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const variantClasses = {
    primary: 'bg-primary-100 text-primary-800',
    secondary: 'bg-secondary-100 text-secondary-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`}>
      {children}
    </span>
  );
};

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'warning', 'error']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
};

/**
 * Rating component
 */
export const Rating = ({ rating, reviews }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(rating));

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {stars.map((filled, i) => (
          <span key={i} className={filled ? 'text-yellow-400' : 'text-gray-300'}>
            ★
          </span>
        ))}
      </div>
      {reviews && (
        <span className="text-sm text-gray-600">
          {rating} ({reviews} reviews)
        </span>
      )}
    </div>
  );
};

Rating.propTypes = {
  rating: PropTypes.number.isRequired,
  reviews: PropTypes.number,
};
