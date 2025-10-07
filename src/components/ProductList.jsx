import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

// ⚙️ Reemplazá este enlace por el de tu Google Sheet (debe terminar en ?output=csv)
const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRVp6jqJ4001N6Er0xuxic4HPLoIn05-gbQfiJ-WCLNyQQzaGFHEH6j-NbV3CBtXiCXWuX2OUDHaT8R/pub?gid=0&single=true&output=csv";

export default function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(SHEET_URL)
      .then((res) => res.text())
      .then((text) => {
        const rows = text.split("\n").map((r) => r.split(","));
        const headers = rows[0].map((h) => h.trim().toLowerCase());

        const items = rows.slice(1).map((cols) => {
          const data = Object.fromEntries(
            headers.map((key, i) => [key, cols[i]?.trim() || ""])
          );

          if (!data.titulo) return null;

          // 🧠 Función para limpiar o adaptar enlaces de imagen
          const parseImageLink = (link) => {
            if (!link) return "";
            const trimmed = link.trim();

            // Si es un enlace de Google Drive, convertimos su formato
            if (trimmed.includes("drive.google.com")) {
              const idMatch = trimmed.match(/[-\w]{25,}/);
              if (idMatch && idMatch[0]) {
                return `https://drive.google.com/uc?export=view&id=${idMatch[0]}`;
              }
            }

            // Enlaces directos (ImgBB, Imgur, Postimages, etc.) quedan tal cual
            return trimmed;
          };

          // Guardamos hasta 3 imágenes (solo las que existan)
          const images = [
            parseImageLink(data.imagen),
            parseImageLink(data.imagen2),
            parseImageLink(data.imagen3),
          ].filter((img) => img !== "");

          return {
            title: data.titulo,
            desc: data.descripcion,
            price: Number(data.precio.replace(/[^0-9.]/g, "")) || 0,
            images,
          };
        });

        setProducts(items.filter(Boolean));
      })
      .catch((err) => console.error("Error al cargar hoja:", err));
  }, []);

  return (
    <div className="product-list">
      {products.length === 0 ? (
        <p>Cargando productos...</p>
      ) : (
        products.map((p) => (
          <ProductCard key={p.title} product={p} addToCart={addToCart} />
        ))
      )}
    </div>
  );
}
