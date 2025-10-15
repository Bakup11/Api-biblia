import React, { useContext, useState } from "react";
import { RecursoContext } from "../context/RecursoContext";

/**
 * Home:
 * - Muestra lista de capítulos del Génesis (según capitulos del context)
 * - Al hacer clic en un capítulo se muestran los versos (se obtiene el JSON del capítulo)
 * - Incluye buscador y filtro por texto entre versos
 *
 * NOTA: la estructura de los JSON de capítulos puede variar.
 * Por ejemplo algunos endpoints devuelven:
 *  { "chapter": 1, "verses": [ { "verse":1, "text": "En el principio..." }, ... ] }
 *
 * Ajusta las claves 'verses' / 'versiculo' según tu JSON real.
 */
export default function Home() {
  const { capitulos, agregarFavorito } = useContext(RecursoContext);
  const [capSeleccionado, setCapSeleccionado] = useState(null);
  const [versos, setVersos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtroCap, setFiltroCap] = useState("");

  async function manejarClicCap(cap) {
    setCapSeleccionado(cap);
    setVersos([]); // limpieza mientras carga

    try {
      // Si capitulos contiene objetos con 'href' o 'url', seguimos el enlace.
      const urlCap = cap.href || cap.url || cap.link;
      if (urlCap) {
        const r = await fetch(urlCap);
        const json = await r.json();
        // intentar detectar estructura
        const versosData = json.verses || json.Verses || json.chapter?.verses || json.data || json.versiculos;
        if (Array.isArray(versosData)) {
          setVersos(versosData.map(v => ({
            numero: v.verse || v.num || v.number || v.verse_number,
            texto: v.text || v.verse_text || v.content
          })));
        } else if (Array.isArray(json)) {
          // a veces el endpoint devuelve un array de versos directamente
          setVersos(json.map(v => ({
            numero: v.verse || v.num || v.number,
            texto: v.text || v.content
          })));
        } else {
          // fallback: inspeccionar propiedades
          const posibles = [];
          for (const key in json) {
            if (Array.isArray(json[key])) posibles.push(...json[key]);
          }
          setVersos(posibles.map(v => ({ numero: v.verse || v.num, texto: v.text || v.content || JSON.stringify(v) })));
        }
      } else {
        // Si cap es solo un número o etiqueta, intentamos construir una ruta conocida del CDN (wldeh/bible-api)
        // ejemplo: https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/en-web/books/genesis/chapters/1.json
        const posibleUrl = `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/en-web/books/genesis/chapters/${cap.numero || cap.number || cap.id || 1}.json`;
        const r2 = await fetch(posibleUrl);
        if (r2.ok) {
          const json2 = await r2.json();
          const v = json2.verses || json2.chapter?.verses || json2.versiculos || json2;
          if (Array.isArray(v)) setVersos(v.map(x => ({ numero: x.verse || x.number, texto: x.text || x.content })));
        } else {
          setVersos([{ numero: 0, texto: "No se pudieron cargar los versos para este capítulo." }]);
        }
      }
    } catch (err) {
      console.error("Error cargando capítulo:", err);
      setVersos([{ numero: 0, texto: "Error al cargar. Revisa la consola." }]);
    }
  }

  // lista filtrada por texto en el campo de filtroCap
  const listaVisible = capitulos.filter((cap, i) => {
    if (!filtroCap) return true;
    const titulo = cap.titulo || cap.title || cap.nombre || `Capítulo ${i + 1}`;
    return titulo.toLowerCase().includes(filtroCap.toLowerCase());
  });

  // verso favorito simple
  function manejarFavorito(verso) {
    const referencia = `${capSeleccionado?.titulo || capSeleccionado?.numero || "Cap"} ${verso.numero}`;
    agregarFavorito({ referencia, texto: verso.texto });
  }

  // aplicar buscador en versos
  const versosFiltrados = versos.filter(v => v.texto && v.texto.toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <div className="home">
      <section className="panel-izq">
        <h2>Capítulos de Génesis</h2>

        <div className="controles">
          <input
            placeholder="Buscar capítulos (ej: '1', 'Gen')"
            value={filtroCap}
            onChange={e => setFiltroCap(e.target.value)}
            className="input"
          />
        </div>

        <ul className="lista-capitulos">
          {listaVisible.length === 0 && <li>Cargando capítulos o ninguno encontrado.</li>}
          {listaVisible.map((cap, idx) => {
            const titulo = cap.titulo || cap.title || cap.nombre || `Capítulo ${idx + 1}`;
            return (
              <li key={idx} className="cap-item">
                <button className="btn-link" onClick={() => manejarClicCap(cap)}>
                  {titulo}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="panel-der">
        <h2>Versos {capSeleccionado ? `- ${capSeleccionado.titulo || capSeleccionado.title || ""}` : ""}</h2>

        <div className="controles">
          <input
            placeholder="Buscar texto en versos..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            className="input"
          />
        </div>

        <ul className="lista-versos">
          {versosFiltrados.length === 0 && <li>No hay versos a mostrar.</li>}
          {versosFiltrados.map((v, i) => (
            <li key={i} className="verso-item">
              <div className="verso-numero">{v.numero}</div>
              <div className="verso-texto">{v.texto}</div>
              <div className="verso-acciones">
                <button onClick={() => manejarFavorito(v)} className="btn-peq">Agregar a favoritos</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
