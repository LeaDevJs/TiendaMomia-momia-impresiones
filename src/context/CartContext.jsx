import React, { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((s) => !s);

  // addToCart(product, qty?)
  const addToCart = (product, qty = 1) => {
    // si ya existe, lo apilo como otra línea simple (sin variantes)
    setCart((prev) => [...prev, { ...product, qty }]);
    setIsCartOpen(true); // abrir al primer agregado
  };

  const clearCart = () => setCart([]);

  const removeFromCart = (index) =>
    setCart((prev) => prev.filter((_, i) => i !== index));

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        clearCart,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
