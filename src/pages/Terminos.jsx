import React from "react";
import { Link } from "react-router-dom";
import "./Legal.css";

export default function Terminos() {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1>Términos y Condiciones</h1>
        <p>
          Al utilizar esta tienda desarrollada con <strong>Tienda Momia</strong>, aceptás cumplir con estos términos y condiciones. Nos reservamos el derecho de modificar o actualizar estos términos en cualquier momento.
        </p>
        <p>
          Los productos, precios y descripciones publicados son responsabilidad de cada tienda individual. <strong>Tienda Momia</strong> no se responsabiliza por el contenido, disponibilidad o transacciones realizadas entre vendedores y compradores.
        </p>
        <p>
          Al navegar y realizar compras en la tienda, aceptás las condiciones aquí establecidas y las políticas de privacidad correspondientes.
        </p>

        <Link to="/" className="back-btn">
          ← Volver a la tienda
        </Link>
      </div>
    </div>
  );
}
