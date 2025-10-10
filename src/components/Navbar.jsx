import React from "react";
import { useCart } from "../context/CartContext";

export default function Navbar({
  logo,
  categories,
  selectedCategory,
  setSelectedCategory,
  search,
  setSearch,
}) {
  const { cartShake, closeCart } = useCart(); // ✅ eliminamos isCartOpen

  return (
    <div className="navbar">
      <div className="nav-left">
        <img src={logo} alt="logo" className="logo" />
        <span className="brand">Momia Impresiones</span>
      </div>

      <div className="nav-center">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="nav-right">
        <button className="menu-btn">Categorías</button>
        <span
          className={`cart-icon ${cartShake ? "shake" : ""}`}
          title="Ver carrito"
          onClick={closeCart}
        >
          🛒
        </span>
      </div>
    </div>
  );
}
