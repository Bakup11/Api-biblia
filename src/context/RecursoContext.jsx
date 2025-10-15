import React, { createContext, useState, useEffect } from "react";

/**
 * Contexto compartido para:
 * - datos cargados (libro, capítulos, versos)
 * - favoritos
 * - funciones para manipular favoritos
 *
 * Nombres en español para claridad.
 */
export const RecursoContext = createContext();

export function RecursoProvider({ children }) {
  const [libroJson, setLibroJson] = useState(null); // JSON principal
  const [capitulos, setCapitulos] = useState([]);   // lista de capítulos (objetos)
  const [favoritos, setFavoritos] = useState([]);   // array de versos favoritos

  // Cambia esta URL si quieres otra versión o libro.
  const URL_LIBRO = "https://bible-api.com/data/web/GEN";

  // Cargar el JSON principal al iniciar la app
  useEffect(() => {
    async function cargarLibro() {
      try {
        const res = await fetch(URL_LIBRO);
        if (!res.ok) throw new Error("No se pudo obtener el JSON principal.");
        const data = await res.json();
        setLibroJson(data);

        // Intentamos obtener la lista de capítulos desde distintas formas posibles
        // (la estructura puede variar entre implementaciones del API)
        // Buscamos propiedades comunes: 'chapters', 'chapters_url', 'books' etc.
        // Ajusta según tu JSON real si es necesario.
        if (Array.isArray(data.chapters) && data.chapters.length > 0) {
          setCapitulos(data.chapters);
        } else if (data.chapters_url) {
          // si hay una URL que lista capítulos
          const r = await fetch(data.chapters_url);
          const json = await r.json();
          setCapitulos(json);
        } else if (data.book && data.book.chapters) {
          setCapitulos(data.book.chapters);
        } else {
          // fallback: si el JSON principal contiene objetos con enlaces a capítulos
          // por ejemplo, data.links -> [{rel: "chapter", href: "..."}]
          const links = data.links || data.capitulo_links || [];
          const capObjs = links
            .filter(l => /chapter/i.test(l.rel || l.href || ""))
            .map((l, i) => ({ titulo: `Capítulo ${i + 1}`, href: l.href }));
          setCapitulos(capObjs);
        }
      } catch (error) {
        console.error("Error cargando libro:", error);
      }
    }

    cargarLibro();
  }, []);

  function agregarFavorito(versoObj) {
    // evita duplicados por referencia a "referencia" (ej: "Genesis 1:1")
    setFavoritos(prev => {
      if (prev.some(f => f.referencia === versoObj.referencia)) return prev;
      return [...prev, versoObj];
    });
  }

  function quitarFavorito(referencia) {
    setFavoritos(prev => prev.filter(f => f.referencia !== referencia));
  }

  return (
    <RecursoContext.Provider value={{
      libroJson, capitulos, favoritos,
      agregarFavorito, quitarFavorito
    }}>
      {children}
    </RecursoContext.Provider>
  );
}
