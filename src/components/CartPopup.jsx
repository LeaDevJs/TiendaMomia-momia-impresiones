import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPopup() {
  const { cart, closeCart, isCartOpen } = useCart(); // eliminamos removeFromCart (no usado)

  if (!isCartOpen) return null;

  const total = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <>
      <div className="overlay" onClick={closeCart}></div>

      <div className="cart-popup">
        <button className="close-btn" onClick={closeCart}>
          ✖
        </button>

        <div className="cart-popup-content">
          <h2>🛒 Carrito</h2>

          {cart.length === 0 ? (
            <p>Tu carrito está vacío</p>
          ) : (
            <ul>
              {cart.map((item, i) => (
                <li key={i}>
                  <img
                    src={item.images?.[0] || "/logo.png"}
                    alt={item.title}
                    onError={(e) => (e.target.src = "/logo.png")}
                  />
                  <div>
                    <strong>{item.title}</strong>
                    <p>Cantidad: {item.quantity}</p>
                    <p>
                      $
                      {((item.price || 0) * (item.quantity || 1)).toLocaleString(
                        "es-AR"
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <h3>
            Total: <strong>${total.toLocaleString("es-AR")}</strong>
          </h3>
        </div>
      </div>
    </>
  );
}
