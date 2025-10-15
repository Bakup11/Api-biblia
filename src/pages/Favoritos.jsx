import React, { useContext } from "react";
import { RecursoContext } from "../context/RecursoContext";

/**
 * Listado simple de favoritos guardados en el context.
 */
export default function Favoritos() {
  const { favoritos, quitarFavorito } = useContext(RecursoContext);

  return (
    <div className="favoritos">
      <h2>Favoritos</h2>
      {favoritos.length === 0 && <p>No tienes favoritos aún. Agrega versos desde Home o Verso Aleatorio.</p>}
      <ul className="lista-favoritos">
        {favoritos.map((f, i) => (
          <li key={i} className="fav-item">
            <div className="fav-ref">{f.referencia}</div>
            <div className="fav-text">{f.texto}</div>
            <button onClick={() => quitarFavorito(f.referencia)} className="btn-peq">Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
