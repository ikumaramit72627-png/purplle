/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ShopContext = createContext();

const STORAGE_KEYS = {
  cart: 'purplle-clone-cart',
  wishlist: 'purplle-clone-wishlist',
  orders: 'purplle-clone-orders'
};

const DELIVERY_FEE = 0;
const DISCOUNT_RATE = 0.1;

function readStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, []));

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist((currentWishlist) => {
      const exists = currentWishlist.some((item) => item.id === product.id);

      if (exists) {
        return currentWishlist.filter((item) => item.id !== product.id);
      }

      return [...currentWishlist, product];
    });
  };

  const isInWishlist = (productId) =>
    wishlist.some((item) => item.id === productId);

  const cartCount = useMemo(
    () => cart.reduce((count, item) => count + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  const discount = useMemo(
    () => Math.round(subtotal * DISCOUNT_RATE),
    [subtotal]
  );

  const payableTotal = useMemo(
    () => subtotal + DELIVERY_FEE - discount,
    [subtotal, discount]
  );

  const placeOrder = (orderData) => {
    const order = {
      id: `PPL${Date.now()}`,
      items: cart,
      subtotal,
      discount,
      deliveryFee: DELIVERY_FEE,
      total: payableTotal,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      ...orderData
    };

    setOrders((currentOrders) => [order, ...currentOrders]);
    setCart([]);
    return order;
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        cartCount,
        subtotal,
        discount,
        deliveryFee: DELIVERY_FEE,
        payableTotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        getCartTotal: () => subtotal,
        getCartCount: () => cartCount,
        placeOrder
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error('useShop must be used within ShopProvider');
  }

  return context;
}
