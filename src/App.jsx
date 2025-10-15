import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Informativa from "./pages/Informativa";
import VersoAleatorio from "./pages/VersoAleatorio";
import Favoritos from "./pages/Favoritos";

/**
 * Componente principal con la barra de navegación (menú)
 * Contiene las 5 "pestañas" solicitadas:
 * - Home (capítulos y versos)
 * - Informativa
 * - Verso Aleatorio (original)
 * - Favoritos
 * - (puedes añadir más pestañas si las necesitas)
 */
export default function App() {
  return (
    <div className="app-contenedor">
      <nav className="menu-principal">
        <h1 className="logo">Biblia - Génesis</h1>
        <ul className="menu-lista">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/informativa">Informativa</Link></li>
          <li><Link to="/verso-aleatorio">Verso Aleatorio</Link></li>
          <li><Link to="/favoritos">Favoritos</Link></li>
        </ul>
      </nav>

      <main className="contenido-principal">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/informativa" element={<Informativa />} />
          <Route path="/verso-aleatorio" element={<VersoAleatorio />} />
          <Route path="/favoritos" element={<Favoritos />} />
        </Routes>
      </main>
    </div>
  );
}
