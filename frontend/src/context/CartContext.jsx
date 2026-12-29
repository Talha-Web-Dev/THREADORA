import { createContext, useEffect, useState } from "react";

export const CartContext = createContext(null);

const STORAGE_KEY = "threadora-cart";

const normalizeCart = (items) => {
  if (!Array.isArray(items)) return [];

  return items.filter((item) =>
    item &&
    (typeof item.id === "number" || typeof item.id === "string") &&
    typeof item.selectedSize === "string" &&
    Number.isFinite(Number(item.price)) &&
    Number.isInteger(Number(item.quantity)) &&
    Number(item.quantity) > 0,
  ).map((item) => ({ ...item, quantity: Number(item.quantity) }));
};

const getSavedCart = () => {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY);
    return savedCart ? normalizeCart(JSON.parse(savedCart)) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getSavedCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Keep the in-memory cart usable if browser storage is unavailable.
    }
  }, [cartItems]);

  const addToCart = (product, selectedSize, quantity = 1) => {
    if (!product || !selectedSize || !Number.isInteger(quantity) || quantity < 1) return;

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id && item.selectedSize === selectedSize,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id && item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          selectedSize,
          quantity,
        },
      ];
    });
  };

  const updateQuantity = (productId, selectedSize, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId && item.selectedSize === selectedSize
          ? { ...item, quantity }
          : item,
      ),
    );
  };

  const removeFromCart = (productId, selectedSize) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) =>
          !(item.id === productId && item.selectedSize === selectedSize),
      ),
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  const shipping = subtotal === 0 || subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shipping;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        shipping,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
