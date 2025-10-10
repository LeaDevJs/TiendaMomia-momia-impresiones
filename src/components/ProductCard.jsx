import React, { useState, useEffect, useCallback } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [currentImg, setCurrentImg] = useState(0);
  const [fade, setFade] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(0);

  const hasMultipleImages = product.images && product.images.length > 1;

  const handleQuantityChange = (delta) => {
    setQuantity((q) => Math.max(1, q + delta));
  };

  const handleAdd = () => addToCart(product, quantity);

  // ✅ nextImg con useCallback (evita warnings y loops)
  const nextImg = useCallback(() => {
    if (!hasMultipleImages) return;
    setFade(true);
    setTimeout(() => {
      setCurrentImg((prev) => (prev + 1) % product.images.length);
      setFade(false);
    }, 250);
  }, [hasMultipleImages, product.images?.length]);

  const prevImg = () => {
    if (!hasMultipleImages) return;
    setFade(true);
    setTimeout(() => {
      setCurrentImg((prev) =>
        prev === 0 ? product.images.length - 1 : prev - 1
      );
      setFade(false);
    }, 250);
  };

  // 🕒 Auto-slide cada 7 segundos
  useEffect(() => {
    if (!hasMultipleImages) return;
    const timer = setInterval(nextImg, 7000);
    return () => clearInterval(timer);
  }, [hasMultipleImages, nextImg]);

  // ⌨️ Cerrar modal con tecla ESC
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // ⌨️ Navegar lightbox con flechas ← →
  useEffect(() => {
    const handleArrow = (e) => {
      if (!lightboxOpen) return;
      if (e.key === "ArrowLeft") {
        setLightboxImg((prev) =>
          prev === 0 ? product.images.length - 1 : prev - 1
        );
      } else if (e.key === "ArrowRight") {
        setLightboxImg((prev) => (prev + 1) % product.images.length);
      }
    };
    window.addEventListener("keydown", handleArrow);
    return () => window.removeEventListener("keydown", handleArrow);
  }, [lightboxOpen, product.images?.length]);

  const formattedPrice =
    typeof product.price === "number" && !isNaN(product.price)
      ? `$${product.price.toLocaleString("es-AR")}`
      : "Consultar";

  return (
    <>
      {/* --- Tarjeta de producto --- */}
      <div className="product-tile">
        <div className="tile-image" onClick={() => setLightboxOpen(true)}>
          {hasMultipleImages && (
            <button
              className="img-btn left"
              onClick={(e) => {
                e.stopPropagation();
                prevImg();
              }}
            >
              ‹
            </button>
          )}

          <img
            src={product.images?.[currentImg] || "/logo.png"}
            alt={product.title}
            className={fade ? "fade-out" : "fade-in"}
            onError={(e) => (e.target.src = "/logo.png")}
          />

          {hasMultipleImages && (
            <button
              className="img-btn right"
              onClick={(e) => {
                e.stopPropagation();
                nextImg();
              }}
            >
              ›
            </button>
          )}

          {/* 🔵 Indicadores inferiores */}
          {hasMultipleImages && (
            <div className="img-dots">
              {product.images.map((_, i) => (
                <span
                  key={i}
                  className={`dot ${i === currentImg ? "active" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImg(i);
                  }}
                ></span>
              ))}
            </div>
          )}
        </div>

        <div className="tile-content">
          <h3>{product.title}</h3>
          {product.desc && <p>{product.desc}</p>}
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

      {/* --- Lightbox ampliado --- */}
      {lightboxOpen && (
        <div className="lightbox" onClick={() => setLightboxOpen(false)}>
          <img
            src={product.images[lightboxImg]}
            alt="Ampliada"
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Flechas dentro del modal */}
          {hasMultipleImages && (
            <>
              <button
                className="lightbox-btn left"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxImg((prev) =>
                    prev === 0 ? product.images.length - 1 : prev - 1
                  );
                }}
              >
                ‹
              </button>

              <button
                className="lightbox-btn right"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxImg((prev) => (prev + 1) % product.images.length);
                }}
              >
                ›
              </button>
            </>
          )}

          {/* 🟢 Info del producto en el modal */}
          <div className="lightbox-info">
            <h4>{product.title}</h4>
            <p>{formattedPrice}</p>
          </div>
        </div>
      )}
    </>
  );
}
