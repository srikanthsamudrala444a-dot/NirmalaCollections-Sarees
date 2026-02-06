import React, { createContext, useContext, useReducer, useEffect } from 'react';
import PropTypes from 'prop-types';
import { cartStorage } from '../services/storageService';

/**
 * Cart Context
 * Manages global cart state for the entire application
 */
const CartContext = createContext();

/**
 * Cart action types
 */
const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  LOAD_CART: 'LOAD_CART',
};

/**
 * Cart reducer function
 */
const cartReducer = (state, action) => {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const existingItem = state.find(
        item => item.id === action.payload.id && item.size === action.payload.size
      );

      if (existingItem) {
        return state.map(item =>
          item.id === action.payload.id && item.size === action.payload.size
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      }

      return [...state, { ...action.payload, quantity: action.payload.quantity || 1 }];
    }

    case CART_ACTIONS.REMOVE_ITEM:
      return state.filter(item => !(item.id === action.payload.id && item.size === action.payload.size));

    case CART_ACTIONS.UPDATE_QUANTITY:
      return state
        .map(item =>
          item.id === action.payload.id && item.size === action.payload.size
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
        .filter(item => item.quantity > 0);

    case CART_ACTIONS.CLEAR_CART:
      return [];

    case CART_ACTIONS.LOAD_CART:
      return action.payload;

    default:
      return state;
  }
};

/**
 * Cart Provider Component
 */
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [isLoading, setIsLoading] = React.useState(true);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = cartStorage.getCart();
    dispatch({ type: CART_ACTIONS.LOAD_CART, payload: savedCart });
    setIsLoading(false);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      cartStorage.saveCart(cart);
    }
  }, [cart, isLoading]);

  // Action functions
  const addToCart = (product, quantity, size) => {
    dispatch({
      type: CART_ACTIONS.ADD_ITEM,
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size,
        quantity,
      },
    });
  };

  const removeFromCart = (id, size) => {
    dispatch({
      type: CART_ACTIONS.REMOVE_ITEM,
      payload: { id, size },
    });
  };

  const updateQuantity = (id, size, quantity) => {
    dispatch({
      type: CART_ACTIONS.UPDATE_QUANTITY,
      payload: { id, size, quantity },
    });
  };

  const clearCart = () => {
    dispatch({ type: CART_ACTIONS.CLEAR_CART });
  };

  // Calculate cart totals
  const calculateTotals = () => {
    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const taxRate = 0.1; // 10% tax
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      itemCount: cart.reduce((count, item) => count + item.quantity, 0),
    };
  };

  const value = {
    cart,
    isLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    ...calculateTotals(),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

/**
 * Custom hook to use cart context
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
