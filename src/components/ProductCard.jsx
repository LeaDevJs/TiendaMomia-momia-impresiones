import React, { useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { title, desc, price, images } = product;

  const hasMultipleImages = images && images.length > 1;
  const [imgIndex, setImgIndex] = useState(0);
  const [animClass, setAnimClass] = useState(""); // animación visible
  const [qty, setQty] = useState(1);
  const [showImagePopup, setShowImagePopup] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);

  const startX = useRef(0);
  const isSwiping = useRef(false);

  // 🔁 Cambio automático con animación
  useEffect(() => {
    if (!hasMultipleImages) return;
    const interval = setInterval(() => handleImageChange("next"), 7000);
    return () => clearInterval(interval);
  }, [hasMultipleImages, images]);

  const handleImageChange = (direction) => {
    setAnimClass(direction === "next" ? "slide-left" : "slide-right");
    setTimeout(() => {
      setImgIndex((prev) => {
        if (direction === "next") return (prev + 1) % images.length;
        return (prev - 1 + images.length) % images.length;
      });
      setAnimClass("fade-in");
    }, 300);
  };

  const nextImg = () => handleImageChange("next");
  const prevImg = () => handleImageChange("prev");

  const increase = () => setQty((q) => q + 1);
  const decrease = () => setQty((q) => (q > 1 ? q - 1 : 1));

  // 🎯 Swipe táctil para celulares
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    isSwiping.current = true;
  };
  const handleTouchMove = (e) => {
    if (!isSwiping.current) return;
    const diff = startX.current - e.touches[0].clientX;
    if (Math.abs(diff) > 40) setSwipeDirection(diff > 0 ? "left" : "right");
  };
  const handleTouchEnd = () => {
    if (!isSwiping.current) return;
    if (swipeDirection === "left") nextImg();
    if (swipeDirection === "right") prevImg();
    setSwipeDirection(null);
    isSwiping.current = false;
  };

  return (
    <>
      <div className="product-tile">
        <div className="tile-image" onClick={() => setShowImagePopup(true)}>
          {hasMultipleImages && (
            <div className="image-controls">
              <button
                className="prev"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImg();
                }}
              >
                ‹
              </button>
              <button
                className="next"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImg();
                }}
              >
                ›
              </button>
            </div>
          )}

          <img
            key={imgIndex}
            src={images[imgIndex]}
            alt={title}
            className={`product-image ${animClass}`}
          />
        </div>

        <div className="tile-info">
          <h3>{title}</h3>
          <p>{desc}</p>
          <div className="tile-price">${price?.toLocaleString("es-AR")}</div>

          <div className="quantity-container">
            <button onClick={decrease}>-</button>
            <span>{qty}</span>
            <button onClick={increase}>+</button>
          </div>

          <button className="add-btn" onClick={() => addToCart(product, qty)}>
            Agregar
          </button>
        </div>
      </div>

      {/* === POPUP DE IMAGEN === */}
      {showImagePopup && (
        <div
          className="image-popup-overlay"
          onClick={() => setShowImagePopup(false)}
        >
          <div
            className={`image-popup ${
              swipeDirection ? `swipe-${swipeDirection}` : ""
            }`}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <button
              className="close-popup"
              onClick={() => setShowImagePopup(false)}
            >
              ✕
            </button>

            {hasMultipleImages && (
              <>
                <button className="arrow prev desktop-only" onClick={prevImg}>
                  ‹
                </button>
                <button className="arrow next desktop-only" onClick={nextImg}>
                  ›
                </button>
              </>
            )}

            <img
              key={imgIndex}
              src={images[imgIndex]}
              alt={title}
              className={`popup-image ${animClass}`}
            />
          </div>
        </div>
      )}
    </>
  );
}
