import React, { useState, useEffect } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";
import Navbar from "./components/Navbar";
import logo from "./assets/logo.png";
import { CartProvider } from "./context/CartContext";
import CartPopup from "./components/CartPopup";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Politica from "./pages/Politica";
import Terminos from "./pages/Terminos";

/** Normaliza encabezados: minúsculas, sin tildes ni espacios */
const norm = (s = "") =>
  s
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, "");

/** Parser CSV robusto (respeta comillas) */
function parseCSV(text, sep) {
  const rows = [];
  let cur = "";
  let row = [];
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cur += c;
      }
    } else {
      if (c === '"') {
        inQuotes = true;
      } else if (c === "\r") {
        // ignore
      } else if (c === "\n") {
        row.push(cur);
        rows.push(row);
        row = [];
        cur = "";
      } else if (c === sep) {
        row.push(cur);
        cur = "";
      } else {
        cur += c;
      }
    }
  }
  if (cur.length > 0 || row.length > 0) {
    row.push(cur);
    rows.push(row);
  }
  return rows;
}

/** Convierte cualquier formato de precio a número (o null) */
function toNumberFromAnyPrice(rawIn = "") {
  let raw = String(rawIn).trim();
  if (!raw) return null;

  raw = raw.replace(/[^\d.,-]/g, "");

  if (/^\d{1,3}(,\d{3})*(\.\d+)?$/.test(raw)) {
    raw = raw.replace(/,/g, "");
  } else if (/^\d{1,3}(\.\d{3})*(,\d+)?$/.test(raw)) {
    raw = raw.replace(/\./g, "").replace(",", ".");
  } else if (raw.includes(",") && raw.includes(".")) {
    if (raw.lastIndexOf(",") > raw.lastIndexOf(".")) {
      raw = raw.replace(/\./g, "").replace(",", ".");
    } else {
      raw = raw.replace(/,/g, "");
    }
  } else if (raw.includes(",")) {
    raw = raw.replace(",", ".");
  }

  const n = parseFloat(raw);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/* === Página principal de la tienda === */
function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState(["Todos"]);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [search, setSearch] = useState("");

  const sheetUrl =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRVp6jqJ4001N6Er0xuxic4HPLoIn05-gbQfiJ-WCLNyQQzaGFHEH6j-NbV3CBtXiCXWuX2OUDHaT8R/pub?gid=0&single=true&output=csv";

  useEffect(() => {
    fetch(sheetUrl)
      .then((r) => r.text())
      .then((data) => {
        const firstLine = data.split("\n")[0] || "";
        const sep = firstLine.includes(";") ? ";" : ",";
        const table = parseCSV(data, sep);
        if (!table.length) return;

        const header = table[0].map((h) => norm(h));
        const rows = table.slice(1);

        const idx = {
          category: header.findIndex((h) =>
            ["categoria", "category", "cat"].includes(h)
          ),
          title: header.findIndex((h) =>
            ["titulo", "title", "nombre"].includes(h)
          ),
          desc: header.findIndex((h) =>
            ["descripcion", "description", "detalle", "desc"].includes(h)
          ),
          price: header.findIndex((h) => ["precio", "price"].includes(h)),
          img1: header.findIndex((h) =>
            ["imagen", "imagen1", "image", "image1", "img", "img1", "foto"].includes(h)
          ),
          img2: header.findIndex((h) => ["imagen2", "image2", "img2"].includes(h)),
          img3: header.findIndex((h) => ["imagen3", "image3", "img3"].includes(h)),
        };

        const take = (cols, i) =>
          i != null && i >= 0 && i < cols.length ? (cols[i] || "").trim() : "";

        const items = rows
          .map((cols) => {
            const title = take(cols, idx.title);
            if (!title) return null;

            const desc = take(cols, idx.desc);
            const nPrice = toNumberFromAnyPrice(take(cols, idx.price));
            const price = nPrice;

            const img1 = take(cols, idx.img1);
            const img2 = take(cols, idx.img2);
            const img3 = take(cols, idx.img3);
            const category = take(cols, idx.category) || "Otros";

            const images = [img1 || logo, img2 || null, img3 || null].filter(Boolean);

            return { title, desc, price, images, category };
          })
          .filter(Boolean);

        setProducts(items);
        setFiltered(items);
        setCategories(["Todos", ...new Set(items.map((i) => i.category))]);
      })
      .catch((e) => console.error("Error CSV:", e));
  }, []);

  useEffect(() => {
    let list = products;
    if (selectedCategory !== "Todos") {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) =>
        (p.title + " " + (p.desc || "")).toLowerCase().includes(q)
      );
    }
    setFiltered(list);
  }, [products, selectedCategory, search]);

  return (
    <>
      <Navbar
        logo={logo}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        search={search}
        setSearch={setSearch}
      />

      <div className="product-list">
        {filtered.length === 0 ? (
          <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
            No se encontraron productos.
          </p>
        ) : (
          filtered.map((p, i) => <ProductCard key={i} product={p} />)
        )}
      </div>

      <CartPopup />
    </>
  );
}

/* === APP PRINCIPAL === */
export default function App() {
  return (
    <Router>
      <CartProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/politica" element={<Politica />} />
            <Route path="/terminos" element={<Terminos />} />
          </Routes>

          <footer className="footer">
            <div className="footer-content">
              <div className="footer-left">
                <img src={logo} alt="Tienda Momia" className="footer-logo" />
                <h2>Tienda Momia</h2>
                <p>Potenciando emprendedores con tiendas simples y poderosas.</p>
              </div>
            </div>

            <div className="footer-bottom">
              <div className="footer-links">
                <a href="/politica">Política de privacidad</a>
                <a href="/terminos">Términos y condiciones</a>
              </div>

              <div className="footer-socials">
                <a
                  href="https://www.instagram.com/momiaimpresiones/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="https://wa.me/541138204385"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>

              <p>© {new Date().getFullYear()} Tienda Momia · Hecho con 💚 en Argentina</p>
            </div>
          </footer>
        </div>
      </CartProvider>
    </Router>
  );
}
