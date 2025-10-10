import React, { useState } from "react";
import "../App.css";
import { useCart } from "../context/CartContext";

export default function Navbar({
  logo,
  categories,
  selectedCategory,
  setSelectedCategory,
  search,
  setSearch,
}) {
  const [showSidebar, setShowSidebar] = useState(false);
  const { cart, toggleCart } = useCart();

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setShowSidebar(false);
  };

  return (
    <>
      {/* === NAVBAR === */}
      <nav className="navbar">
        <div className="nav-left">
          <img src={logo} alt="Logo" className="logo" />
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
          <button className="menu-btn" onClick={() => setShowSidebar(true)}>
            Categorías
          </button>

          <div className="cart-icon" onClick={toggleCart}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M0 1a1 1 0 0 1 1-1h1.5a.5.5 0 0 1 .485.379L3.89 4H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 13H4a.5.5 0 0 1-.491-.408L1.01 1H1a1 1 0 0 1-1-1zm3.102 5l.84 4.5H12.5l1.2-6H3.102zM6 14a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm5 1a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
            </svg>
            {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
          </div>
        </div>
      </nav>

      {/* === SIDEBAR === */}
      {showSidebar && (
        <>
          {/* Fondo oscuro detrás del panel */}
          <div
            className="sidebar-overlay"
            onClick={() => setShowSidebar(false)}
          ></div>

          <aside className={`sidebar show`}>
            <div className="sidebar-header">
              <h3>Categorías</h3>
              <button
                className="close-btn"
                onClick={() => setShowSidebar(false)}
              >
                ✕
              </button>
            </div>

            <div className="sidebar-body">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  className={`cat-item ${
                    selectedCategory === cat ? "active" : ""
                  }`}
                  onClick={() => handleCategoryClick(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>
        </>
      )}
    </>
  );
}
