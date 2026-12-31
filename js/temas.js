/* =====================================================================
   SABORES (temas de color)
   Cada sabor tiene un dibujo de su torta y cambia los colores de la página.
   Los colores de cada tema están en css/styles.css (html[data-tema=...]).
   Para agregar un sabor: añade una línea aquí y su bloque de colores en el CSS.
   - id:     nombre corto sin espacios ni tildes (el mismo que uses en el CSS)
   - nombre: lo que ve el cliente
   - mint:   color de fondo principal (solo para la barra del navegador en el celular)
   ===================================================================== */
(function () {
  var K = "#000";

  // Trozo de torta en 3D: bizcocho, crema, cobertura de arriba y un adorno
  function trozo(c) {
    var bandas = "";
    // líneas de capas (frente y lado)
    [[35, 1], [42, 1], [46, 1]].forEach(function (b) {
      bandas += '<path d="M10 ' + b[0] + ' H50 L58 ' + (b[0] - 8) + '" fill="none" stroke="' + K + '" stroke-width="1.6" stroke-linejoin="round"/>';
    });
    return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">' +
      // lado derecho
      '<path d="M50 30 L58 22 V44 L50 52 Z" fill="' + c.lado + '" stroke="' + K + '" stroke-width="2"/>' +
      // frente: bizcocho
      '<rect x="10" y="30" width="40" height="22" fill="' + c.bizcocho + '" stroke="' + K + '" stroke-width="2"/>' +
      // crema (dos capas)
      '<rect x="10" y="30" width="40" height="5" fill="' + c.crema + '"/>' +
      '<rect x="10" y="42" width="40" height="4" fill="' + c.crema + '"/>' +
      bandas +
      '<rect x="10" y="30" width="40" height="22" fill="none" stroke="' + K + '" stroke-width="2"/>' +
      // tapa
      '<path d="M10 30 L18 22 H58 L50 30 Z" fill="' + c.tapa + '" stroke="' + K + '" stroke-width="2"/>' +
      (c.extra || "") +
      "</svg>";
  }

  function fresa(x, y, s) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<path d="M0 -6 C6 -6 7 0 0 7 C-7 0 -6 -6 0 -6 Z" fill="#E0314B" stroke="' + K + '" stroke-width="1.8"/>' +
      '<path d="M-4 -6 L0 -9 L4 -6 L0 -4.5 Z" fill="#3FA34D" stroke="' + K + '" stroke-width="1.4"/>' +
      '<circle cx="-2" cy="-1" r=".8" fill="#fff"/><circle cx="2" cy="0" r=".8" fill="#fff"/><circle cx="0" cy="3" r=".8" fill="#fff"/></g>';
  }
  function punto(x, y, col) { return '<circle cx="' + x + '" cy="' + y + '" r="1.5" fill="' + col + '" stroke="' + K + '" stroke-width="1"/>'; }

  var TEMAS = [
    {
      id: "dekorato", nombre: "Dekorato", mint: "#B6DCCC",
      svg: '<svg class="iso" viewBox="0 0 1010.7 902.3" aria-hidden="true" focusable="false"><use href="#sym-iso"/></svg>'
    },
    {
      id: "chocolate", nombre: "Chocolate", mint: "#E2C9B2",
      svg: trozo({
        lado: "#5A3322", bizcocho: "#6F4330", crema: "#C99A72", tapa: "#3E2217",
        extra: '<path d="M28 25 q2 -4 4 0 q2 4 4 0" fill="none" stroke="#C99A72" stroke-width="2"/>' +
               '<path d="M42 24 l3 -1 M24 24 l2 -1" stroke="#C99A72" stroke-width="2"/>' +
               '<circle cx="35" cy="17" r="4" fill="#3E2217" stroke="' + K + '" stroke-width="1.8"/><path d="M35 13 q1 -4 4 -5" fill="none" stroke="' + K + '" stroke-width="1.6"/>'
      })
    },
    {
      id: "vainilla", nombre: "Vainilla", mint: "#F6E7C8",
      svg: trozo({
        lado: "#EBD08C", bizcocho: "#F3DFA8", crema: "#FFFBEF", tapa: "#FFFBEF",
        extra: punto(26, 26, "#E0314B") + punto(34, 24, "#3C8DDE") + punto(42, 26, "#F2B400") + punto(48, 24, "#E0314B") + punto(21, 24.5, "#3FA34D") +
               '<path d="M33 18 l6 -9 l3 2 z" fill="#E8C770" stroke="' + K + '" stroke-width="1.6"/>'
      })
    },
    {
      id: "red-velvet", nombre: "Red velvet", mint: "#F4C9CC",
      svg: trozo({
        lado: "#9C1F27", bizcocho: "#B3262E", crema: "#FFFFFF", tapa: "#FFFFFF",
        extra: '<path d="M34 24.5 C28 20 30 15 34 18 C38 15 40 20 34 24.5 Z" fill="#B3262E" stroke="' + K + '" stroke-width="1.6"/>' +
               punto(23, 25, "#B3262E") + punto(46, 25, "#B3262E") + punto(42, 22.5, "#B3262E")
      })
    },
    {
      id: "tres-leches", nombre: "Tres leches", mint: "#D4E5F2",
      svg: trozo({
        lado: "#EBCF99", bizcocho: "#F6E3B5", crema: "#FFFFFF", tapa: "#FFFFFF",
        extra: '<path d="M10 30 v6 q2 3 4 0 v-3 M26 30 v8 q2 3 4 0 v-5 M44 30 v5 q2 3 4 0 v-2" fill="#fff" stroke="' + K + '" stroke-width="1.8"/>' +
               '<circle cx="34" cy="18" r="4" fill="#D92D3A" stroke="' + K + '" stroke-width="1.8"/><path d="M34 14 q2 -5 6 -5" fill="none" stroke="' + K + '" stroke-width="1.6"/>' +
               '<path d="M28 25 h12" stroke="#B9783A" stroke-width="1.6"/>'
      })
    },
    {
      id: "zanahoria", nombre: "Zanahoria", mint: "#FFD9B8",
      svg: trozo({
        lado: "#D17A25", bizcocho: "#E8933A", crema: "#FFF3DC", tapa: "#FFF3DC",
        extra: '<path d="M28 25 L40 25 L34 11 Z" fill="#F07B16" stroke="' + K + '" stroke-width="1.8"/>' +
               '<path d="M34 11 l-3 -4 M34 11 l1 -5 M34 11 l4 -3" stroke="#3FA34D" stroke-width="2"/>' +
               '<path d="M31.5 19 h4 M32.5 22.5 h3" stroke="' + K + '" stroke-width="1.2"/>'
      })
    },
    {
      id: "maracuya", nombre: "Maracuyá", mint: "#FFE76A",
      svg: trozo({
        lado: "#F0C400", bizcocho: "#FFE06B", crema: "#FFC82E", tapa: "#FFC82E",
        extra: '<circle cx="34" cy="17" r="8" fill="#F2A900" stroke="' + K + '" stroke-width="1.8"/>' +
               '<circle cx="34" cy="17" r="5" fill="#FFE98A" stroke="' + K + '" stroke-width="1.2"/>' +
               '<circle cx="32" cy="15.5" r="1" fill="' + K + '"/><circle cx="36" cy="16" r="1" fill="' + K + '"/><circle cx="33.5" cy="19.5" r="1" fill="' + K + '"/><circle cx="36.5" cy="19" r=".9" fill="' + K + '"/>'
      })
    },
    {
      id: "lucuma", nombre: "Lúcuma", mint: "#E6DC9C",
      svg: trozo({
        lado: "#C99A2A", bizcocho: "#E4B64A", crema: "#F5E7A0", tapa: "#EBD775",
        extra: '<circle cx="34" cy="17" r="8" fill="#D8B93A" stroke="' + K + '" stroke-width="1.8"/>' +
               '<ellipse cx="34" cy="17.5" rx="3" ry="4" fill="#7A4A22" stroke="' + K + '" stroke-width="1.2"/>' +
               '<path d="M34 9 q1 -3 4 -3" fill="none" stroke="#3FA34D" stroke-width="2"/>'
      })
    },
    {
      id: "fresa", nombre: "Fresas con crema", mint: "#F9CAD7",
      svg: trozo({
        lado: "#F0C99A", bizcocho: "#F9DDB5", crema: "#FFFFFF", tapa: "#FFFFFF",
        extra: fresa(34, 17, 1.35) + fresa(23, 24, .7) + fresa(46, 24, .7)
      })
    }
  ];

  window.TEMAS = TEMAS;
})();
