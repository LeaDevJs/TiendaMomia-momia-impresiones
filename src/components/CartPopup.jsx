import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPopup() {
  const { cart, isCartOpen, closeCart, clearCart } = useCart();

  if (!isCartOpen) return null;

  const total = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.qty || 1),
    0
  );

  const message = cart
    .map(
      (item) =>
        `• ${item.title}${item.qty ? ` x${item.qty}` : ""} - $${(
          (Number(item.price) || 0) * (item.qty || 1)
        ).toLocaleString("es-AR")}`
    )
    .join("\n");

  const whatsappLink = `https://wa.me/541138204385?text=${encodeURIComponent(
    `Hola! Quiero hacer este pedido:\n\n${message}\n\nTotal: $${total.toLocaleString(
      "es-AR"
    )}`
  )}`;

  return (
    <>
      {/* Fondo clickeable para cerrar */}
      <div className="cart-overlay" onClick={closeCart} />

      <aside className="cart-popup">
        <div className="cart-header">
          <h2>🛒 Carrito</h2>
          <button type="button" className="close-btn" onClick={closeCart}>
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart" style={{ padding: "12px 16px" }}>
            No hay productos en el carrito.
          </p>
        ) : (
          <ul className="cart-list">
            {cart.map((item, i) => (
              <li key={`${item.title}-${i}`} className="cart-item">
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="cart-img"
                />
                <div className="cart-info">
                  <strong>{item.title}</strong>
                  <div style={{ color: "#666", fontSize: ".92rem" }}>
                    {item.qty ? `Cantidad: ${item.qty} · ` : null}
                    ${Number(item.price || 0).toLocaleString("es-AR")}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <strong>${total.toLocaleString("es-AR")}</strong>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="cart-btn green"
              onClick={closeCart}
            >
              Enviar pedido por WhatsApp
            </a>

            <button
              type="button"
              className="cart-btn gray"
              onClick={clearCart}
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
