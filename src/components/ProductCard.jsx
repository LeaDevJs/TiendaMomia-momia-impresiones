import React from "react";
import "../App.css";

export default function ProductCard({ product, addToCart }) {
  const { title, desc, price, images } = product;
  const img = images?.[0];

  return (
    <div className="product-tile">
      <div className="tile-image">
        <img src={img} alt={title} loading="lazy" />
      </div>

      <div className="tile-info">
        <h3>{title}</h3>
        {desc && <p className="tile-desc">{desc}</p>}
        <div className="tile-bottom">
          <span className="tile-price">{price}</span>
          <button onClick={() => addToCart(product)} className="tile-btn">
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
