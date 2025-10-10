import React, { useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { title, desc, price, images } = product;

  const hasMultipleImages = images && images.length > 1;
  const [imgIndex, setImgIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [showImagePopup, setShowImagePopup] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);

  const startX = useRef(0);
  const isSwiping = useRef(false);

  useEffect(() => {
    if (!hasMultipleImages) return;
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % images.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [images, hasMultipleImages]);

  const nextImg = () => setImgIndex((prev) => (prev + 1) % images.length);
  const prevImg = () => setImgIndex((prev) => (prev - 1 + images.length) % images.length);

  const increase = () => setQty((q) => q + 1);
  const decrease = () => setQty((q) => (q > 1 ? q - 1 : 1));

  // 🎯 SWIPE DETECTION para celulares
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    isSwiping.current = true;
  };

  const handleTouchMove = (e) => {
    if (!isSwiping.current) return;
    const currentX = e.touches[0].clientX;
    const diff = startX.current - currentX;

    if (Math.abs(diff) > 40) {
      setSwipeDirection(diff > 0 ? "left" : "right");
    }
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
              <button className="prev" onClick={(e) => { e.stopPropagation(); prevImg(); }}>‹</button>
              <button className="next" onClick={(e) => { e.stopPropagation(); nextImg(); }}>›</button>
            </div>
          )}
          <img src={images[imgIndex]} alt={title} />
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
            className={`image-popup ${swipeDirection ? `swipe-${swipeDirection}` : ""}`}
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
                <button className="arrow prev desktop-only" onClick={prevImg}>‹</button>
                <button className="arrow next desktop-only" onClick={nextImg}>›</button>
              </>
            )}

            <img src={images[imgIndex]} alt={title} />
          </div>
        </div>
      )}
    </>
  );
}
