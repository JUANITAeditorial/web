/* ==========================================================================
   LÁMINAS PARA COLOREAR — páginas reales de los libros
   Las imágenes van en la carpeta assets/laminas/ del sitio.
   Para agregar más páginas, súbelas a esa carpeta y añade su nombre aquí
   (se muestran en este orden; si un santo tiene varias, aparecen miniaturas para elegir).

   Para dibujos a lápiz o con líneas abiertas se puede usar { archivo, umbral, cerrar }:
     umbral: 0–255, qué tan claro puede ser un trazo y aún contar como línea (normal 200)
     cerrar: píxeles que se engrosan las líneas para tapar huecos (normal 0)
   ========================================================================== */

const Laminas = (function () {
  const LAMINAS_REALES = {
    carlo:     ["carlo-01.png"],
    teresita:  ["teresita-01.png"],
    padrepio:  ["padrepio-01.png"],
    juanpablo: ["juanpablo-01.png"],
    laura:     [{ archivo: "laura-01.png", umbral: 225, cerrar: 2 }],
    martin:    ["martin-01.png"],
    juana:     ["juana-01.png"],
    angel:     ["angel-01.png"]
  };

  return {
    de(id) {
      return (LAMINAS_REALES[id] || []).map((n, i) => {
        const o = typeof n === "string" ? { archivo: n } : n;
        return { tipo: "imagen", src: "assets/laminas/" + o.archivo, umbral: o.umbral, cerrar: o.cerrar, nombre: `Página ${i + 1}` };
      });
    }
  };
})();
