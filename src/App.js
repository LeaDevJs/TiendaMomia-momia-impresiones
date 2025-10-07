import React, { useEffect, useState } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const sheetUrl =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRVp6jqJ4001N6Er0xuxic4HPLoIn05-gbQfiJ-WCLNyQQzaGFHEH6j-NbV3CBtXiCXWuX2OUDHaT8R/pub?gid=0&single=true&output=csv";

  useEffect(() => {
    fetch(sheetUrl)
      .then((res) => res.text())
      .then((data) => {
        const rows = data.split("\n").slice(1);
        const parsed = rows
          .map((r) => {
            const cols = r.split(",");
            const title = cols[0]?.trim();
            const desc = cols[1]?.trim();
            const price = cols[2]?.replace(/[^\d.,]/g, "").trim();
            const img1 = cols[3]?.trim();
            const img2 = cols[4]?.trim();
            const img3 = cols[5]?.trim();

            const images = [img1, img2, img3].filter(
              (url) => url && url.startsWith("http")
            );

            return { title, desc, price, images };
          })
          .filter((p) => p.title && p.images.length > 0);

        setProducts(parsed);
      })
      .catch((err) => console.error("Error cargando productos:", err));
  }, []);

  const addToCart = (product) => setCart((prev) => [...prev, product]);
  const removeFromCart = (index) =>
    setCart((prev) => prev.filter((_, i) => i !== index));

  const sendToWhatsApp = () => {
    const total = cart.reduce(
      (acc, p) => acc + parseFloat(p.price.replace(",", ".")) || 0,
      0
    );
    const message =
      "🛍️ *Pedido desde Tienda Momia*\n\n" +
      cart.map((p) => `• ${p.title} - $${p.price}`).join("\n") +
      `\n\nTotal: $${total}`;
    const phone = "5491123456789";
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="app">
      <h1>🧡 Tienda Momia</h1>

      <div className="product-list">
        {products.map((p, i) => (
          <ProductCard key={i} product={p} addToCart={addToCart} />
        ))}
      </div>

      <div className="cart">
        <h2>🛒 Carrito</h2>
        {cart.length === 0 ? (
          <p>No hay productos en el carrito</p>
        ) : (
          <>
            <ul>
              {cart.map((item, i) => (
                <li key={i}>
                  {item.title} - ${item.price}{" "}
                  <button className="remove" onClick={() => removeFromCart(i)}>
                    ❌
                  </button>
                </li>
              ))}
            </ul>
            <button className="whatsapp" onClick={sendToWhatsApp}>
              Enviar pedido por WhatsApp
            </button>
          </>
        )}
      </div>
    </div>
  );
}
