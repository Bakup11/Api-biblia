import React, { useState, useContext } from "react";
import { RecursoContext } from "../context/RecursoContext";

/**
 * Verso Aleatorio:
 * - Al presionar el botón obtiene un verso aleatorio
 * - Respeta la estructura de la API pública si devuelve 'random' o permite obtener capítulos y versos
 */
export default function VersoAleatorio() {
  const { libroJson, agregarFavorito } = useContext(RecursoContext);
  const [verso, setVerso] = useState(null);
  const [cargando, setCargando] = useState(false);

  async function obtenerVersoAleatorio() {
    setCargando(true);
    try {
      // Intentamos un endpoint "random" si existiera (algunas implementaciones lo soportan).
      // En caso contrario, construimos aleatoriamente: elegimos un capítulo y un verso.
      const randomEndpoint = "https://bible-api.com/random";
      const r = await fetch(randomEndpoint);
      if (r.ok) {
        const j = await r.json();
        // Formato esperado: { reference: "Genesis 1:1", text: "En el principio..." }
        setVerso({
          referencia: j.reference || j.referencia || `${j.book_name} ${j.chapter}:${j.verse}`,
          texto: j.text || j.texto || j.verseText || JSON.stringify(j)
        });
        setCargando(false);
        return;
      }

      // Fallback manual:
      // - si el contexto tiene capítulos, elegimos uno al azar y pedimos un verso del mismo.
      if (libroJson && libroJson.chapters && libroJson.chapters.length > 0) {
        const caps = libroJson.chapters;
        const cap = caps[Math.floor(Math.random() * caps.length)];
        // intentar seguir enlace del capítulo
        const url = cap.href || cap.url || cap.link;
        if (url) {
          const rc = await fetch(url);
          const jc = await rc.json();
          const versos = jc.verses || jc.chapter?.verses || jc;
          if (Array.isArray(versos) && versos.length > 0) {
            const v = versos[Math.floor(Math.random() * versos.length)];
            setVerso({
              referencia: `${cap.titulo || cap.title || "Cap"} ${v.verse || v.number}`,
              texto: v.text || v.texto || v.content
            });
            setCargando(false);
            return;
          }
        }
      }

      // último recurso: pedir un capítulo 1 y verso 1 desde CDN
      const fallbackUrl = "https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/en-web/books/genesis/chapters/1.json";
      const rf = await fetch(fallbackUrl);
      const jf = await rf.json();
      const vf = (jf.verses && jf.verses[0]) || jf[0];
      setVerso({ referencia: `Genesis 1:${vf?.verse || 1}`, texto: vf?.text || vf?.content || "..." });
    } catch (err) {
      console.error("Error obteniendo verso aleatorio:", err);
      setVerso({ referencia: "Error", texto: "No se pudo obtener verso aleatorio." });
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="verso-aleatorio">
      <h2>Verso aleatorio</h2>
      <div className="controles">
        <button onClick={obtenerVersoAleatorio} className="btn-principal">
          {cargando ? "Cargando..." : "Obtener verso aleatorio"}
        </button>
      </div>

      {verso && (
        <div className="tarjeta-verso">
          <div className="referencia">{verso.referencia}</div>
          <div className="texto">{verso.texto}</div>
          <div>
            <button onClick={() => agregarFavorito({ referencia: verso.referencia, texto: verso.texto })} className="btn-peq">Favorito</button>
          </div>
        </div>
      )}
    </div>
  );
}
