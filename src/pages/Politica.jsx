import React from "react";
import { Link } from "react-router-dom";
import "./Legal.css";

export default function Politica() {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1>Política de Privacidad</h1>
        <p>
          En <strong>Tienda Momia</strong> valoramos tu privacidad. No compartimos tu información personal con terceros y utilizamos tus datos solo para procesar pedidos, mejorar nuestros servicios y ofrecerte una mejor experiencia.
        </p>
        <p>
          La información que nos brindes (como nombre, correo o datos de contacto) se utilizará exclusivamente con fines comerciales legítimos y dentro del marco legal vigente.
        </p>
        <p>
          Al usar nuestra plataforma, aceptás esta política. Podés contactarnos en cualquier momento para solicitar la eliminación o actualización de tus datos personales.
        </p>

        <Link to="/" className="back-btn">
          ← Volver a la tienda
        </Link>
      </div>
    </div>
  );
}
