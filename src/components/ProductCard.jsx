import React from "react";
import "../App.css";

export default function ProductCard({ product, addToCart }) {
  const { title, desc, price, images } = product;
  const img = images[0];

  return (
    <div className="card">
      <div className="image-container">
        <div
          className="image-blur"
          style={{ backgroundImage: `url(${img})` }}
        ></div>
        <img src={img} alt={title} className="product-img" />
      </div>

      <div className="card-info">
        <h3>{title}</h3>
        <p>{desc}</p>
        <b>${parseInt(price).toLocaleString("es-AR")}</b>
        <button onClick={() => addToCart(product)}>Agregar</button>
      </div>
    </div>
  );
}
