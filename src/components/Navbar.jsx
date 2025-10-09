import React, { useState } from "react";

export default function Navbar({
  logo,
  categories,
  selectedCategory,
  setSelectedCategory,
  search,
  setSearch,
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="nav-left">
          <img src={logo} alt="Momia Logo" className="logo" />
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
          <button className="menu-btn" onClick={() => setOpen(true)}>
            📂 Categorías
          </button>
        </div>
      </header>

      {/* Drawer lateral de categorías */}
      <aside className={`sidebar ${open ? "show" : ""}`}>
        <div className="sidebar-header">
          <h3>Categorías</h3>
          <button className="close-btn" onClick={() => setOpen(false)}>
            ✖
          </button>
        </div>
        <div className="sidebar-body">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-item ${cat === selectedCategory ? "active" : ""}`}
              onClick={() => {
                setSelectedCategory(cat);
                setOpen(false);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </aside>

      {open && <div className="overlay" onClick={() => setOpen(false)} />}
    </>
  );
}
