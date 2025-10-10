import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPopup() {
  const { cart, removeFromCart, setIsCartOpen, isCartOpen } = useCart();

  const total = cart.reduce((sum, item) => {
    const price = typeof item.price === "number" ? item.price : 0;
    return sum + price * (item.quantity || 1);
  }, 0);

  const handleSendWhatsApp = () => {
    if (cart.length === 0) return;

    const phoneNumber = "+541138204385"; // 📱 tu número en formato internacional (ej: 54 + código área + número)
    const messageLines = [
      "🛒 *Nuevo pedido desde Momia Impresiones!*",
      "",
      ...cart.map(
        (p, i) =>
          `${i + 1}. ${p.title} — Cant: ${p.quantity || 1} — ${
            typeof p.price === "number" ? `$${p.price.toLocaleString("es-AR")}` : p.price
          }`
      ),
      "",
      `💰 *Total:* $${total.toLocaleString("es-AR")}`,
      "",
      "📦 Por favor, confirmame disponibilidad 🙏"
    ];

    const message = encodeURIComponent(messageLines.join("\n"));
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, "_blank");
  };

  return (
    <>
      {isCartOpen && (
        <div className="cart-popup">
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
          <div className="cart-popup-content">
            <h2>🛍️ Tu Carrito</h2>

            {cart.length === 0 ? (
              <p>El carrito está vacío</p>
            ) : (
              <>
                <ul>
                  {cart.map((item, i) => (
                    <li key={i}>
                      <img
                        src={item.images?.[0] || "/logo.png"}
                        alt={item.title}
                      />
                      <div>
                        <strong>{item.title}</strong>
                        <p>
                          Cantidad: {item.quantity || 1}
                          <br />
                          {typeof item.price === "number"
                            ? `$${item.price.toLocaleString("es-AR")}`
                            : "Consultar"}
                        </p>
                      </div>
                      <button onClick={() => removeFromCart(item)}>🗑️</button>
                    </li>
                  ))}
                </ul>

                <h3 style={{ marginTop: 20 }}>
                  Total: <span>${total.toLocaleString("es-AR")}</span>
                </h3>

                <button
                  className="send-wsp-btn"
                  onClick={handleSendWhatsApp}
                >
                  📲 Enviar pedido por WhatsApp
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
