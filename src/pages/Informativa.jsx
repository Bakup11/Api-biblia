import React from "react";

/**
 * Página informativa simple: puedes ampliarla con metadatos del libro, atribuciones, licencia, etc.
 */
export default function Informativa() {
  return (
    <div className="informativa">
      <h2>Información del proyecto / fuente</h2>
      <p>
        Esta aplicación demo obtiene datos desde <strong>bible-api.com</strong> y
        usa la estructura pública de datos. Dependiendo de la implementación del JSON
        (algunas variantes sirven enlaces a capítulos dentro del JSON principal) el
        código sigue esos enlaces automáticamente cuando están disponibles.
      </p>

      <h3>Atribuciones</h3>
      <ul>
        <li>Fuente de datos pública: <em>bible-api.com</em>. (Ver documentación del servicio para detalles de versiones y licencias).</li>
        <li>Repositorio con datos CDN: <em>wldeh/bible-api</em> (utilizado como fallback en este ejemplo).</li>
      </ul>

      <p>Diseñado por: Wilson Carmona</p>
    </div>
  );
}
