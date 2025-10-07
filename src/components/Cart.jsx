// src/components/Cart.jsx
import React from "react";

export default function Cart({ cart, removeFromCart, sendToWhatsApp }) {
  const total = cart.reduce((acc, p) => acc + Number(p.price), 0);

  return (
    <div className="cart">
      <h2>🛒 Carrito</h2>
      {cart.length === 0 ? (
        <p>No hay productos en el carrito</p>
      ) : (
        <>
          {cart.map((p, i) => (
            <div key={i} className="cart-item">
              <span>{p.title}</span>
              <b>${p.price}</b>
              <button onClick={() => removeFromCart(i)}>✖</button>
            </div>
          ))}
          <hr />
          <p>Total: <b>${total}</b></p>
          <button onClick={sendToWhatsApp}>Enviar pedido por WhatsApp</button>
        </>
      )}
    </div>
  );
}
