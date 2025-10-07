import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, addToCart }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #f7f8fa 0%, #ffffff 100%)",
        padding: "60px 20px",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxSizing: "border-box",
      }}
    >
      {/* === TÍTULO === */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 800,
            color: "#111",
            marginBottom: "10px",
            letterSpacing: "-0.5px",
          }}
        >
          Tienda Momia
        </h1>
        <div
          style={{
            width: "80px",
            height: "3px",
            background: "#22c55e",
            margin: "0 auto",
            borderRadius: "2px",
          }}
        ></div>
        <p
          style={{
            marginTop: "10px",
            color: "#555",
            fontSize: "1rem",
            maxWidth: "500px",
            marginInline: "auto",
          }}
        >
          Productos diseñados con amor 💚 — explorá y elegí los tuyos.
        </p>
      </div>

      {/* === GRID DE PRODUCTOS === */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: "24px",
          width: "100%",
          maxWidth: "1100px",
          transition: "all 0.3s ease",
        }}
      >
        {products.map((product, index) => (
          <div
            key={index}
            style={{
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow =
                "0 10px 20px rgba(0,0,0,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <ProductCard product={product} addToCart={addToCart} />
          </div>
        ))}
      </div>

      {/* === PIE DE PÁGINA === */}
      <footer
        style={{
          marginTop: "60px",
          color: "#777",
          fontSize: "0.9rem",
          textAlign: "center",
        }}
      >
        <p>© {new Date().getFullYear()} Tienda Momia — Todos los derechos reservados.</p>
        <p style={{ fontSize: "0.8rem", marginTop: "6px" }}>
          Hecho con ❤️ por Momia Impresiones
        </p>
      </footer>
    </div>
  );
}
