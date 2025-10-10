import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (delta) => {
    setQuantity((q) => Math.max(1, q + delta));
  };

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  const formattedPrice =
    typeof product.price === "number" && !isNaN(product.price)
      ? `$${product.price.toLocaleString("es-AR")}`
      : "Consultar";

  return (
    <div className="product-tile">
      <div className="tile-image">
        <img
          src={product.images?.[0] || "/logo.png"}
          alt={product.title}
          onError={(e) => (e.target.src = "/logo.png")}
        />
      </div>

      <div className="tile-content">
        <h3>{product.title}</h3>
        <p>{product.desc || ""}</p>
        <strong className="price">{formattedPrice}</strong>

        <div className="quantity-container">
          <button onClick={() => handleQuantityChange(-1)}>-</button>
          <span>{quantity}</span>
          <button onClick={() => handleQuantityChange(1)}>+</button>
        </div>

        <button className="add-btn" onClick={handleAdd}>
          Agregar
        </button>
      </div>
    </div>
  );
}
