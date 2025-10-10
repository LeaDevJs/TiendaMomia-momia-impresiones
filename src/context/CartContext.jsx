import React, { createContext, useContext, useState } from "react";
import AddedAlert from "../components/AddedAlert";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState("");
  const [cartShake, setCartShake] = useState(false); // 👈 nuevo

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.title === product.title);
      if (existing) {
        return prev.map((p) =>
          p.title === product.title
            ? { ...p, quantity: (p.quantity || 1) + quantity }
            : p
        );
      } else {
        return [...prev, { ...product, quantity }];
      }
    });

    // Popup temporal
    setAlertMsg(`"${product.title}" agregado al carrito`);
    setTimeout(() => setAlertMsg(""), 2000);

    // Abrir carrito y animar icono
    setIsCartOpen(true);
    setCartShake(true);
    setTimeout(() => setCartShake(false), 500); // rebote corto
  };

  const closeCart = () => setIsCartOpen(false);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        closeCart,
        isCartOpen,
        cartShake, // 👈 lo compartimos
      }}
    >
      {children}
      {alertMsg && <AddedAlert message={alertMsg} onClose={() => setAlertMsg("")} />}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
