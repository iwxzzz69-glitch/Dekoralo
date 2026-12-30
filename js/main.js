(function () {
  var C = window.DEKORATO || {};
  var CARTA = window.CARTA || [];

  // ---- Utilidades ----
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function waLink(texto) {
    var num = String(C.whatsapp || "").replace(/\D/g, "");
    if (!num) return null;
    return "https://wa.me/" + num + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }
  function abrirWhatsApp(texto) {
    var url = waLink(texto);
    if (!url) {
      alert("Falta configurar el número de WhatsApp en js/config.js");
      return;
    }
    window.open(url, "_blank", "noopener");
  }

  // ---- Menú móvil ----
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    var cerrar = function () {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Abrir menú");
    };
    burger.addEventListener("click", function () {
      var abierto = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(abierto));
      burger.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) cerrar(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });
  }

  // ---- Textos de config.js ----
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var v = C[el.getAttribute("data-cfg")];
    if (v) el.textContent = v;
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---- Redes ----
  function red(id, base, user) {
    var el = document.getElementById(id);
    if (!el || !user) return;
    el.href = base + String(user).replace(/^@/, "");
    el.textContent = (id === "igBtn" ? "Instagram" : "TikTok") + " · @" + String(user).replace(/^@/, "");
    el.hidden = false;
  }
  red("igBtn", "https://instagram.com/", C.instagram);
  red("ttBtn", "https://www.tiktok.com/@", C.tiktok);

  // ---- Botones generales de WhatsApp ----
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      abrirWhatsApp("Hola Dekorato, quiero hacer un pedido.");
    });
  });

  // ---- Carta ----
  var ARROWS = [
    "M66 30 C54 8 30 4 10 20",
    "M66 26 C56 4 44 42 30 20 S16 8 10 20",
    "M66 12 C50 2 22 6 10 20"
  ];
  var menu = document.getElementById("menu");
  if (menu) {
    menu.innerHTML = CARTA.map(function (t, i) {
      var pic = t.foto
        ? '<img class="photo__real" src="' + esc(t.foto) + '" alt="' + esc(t.nombre) + '" loading="lazy">'
        : '<img class="photo__iso" src="assets/isotipo-verde.svg" alt="">';
      var tag = t.nuevo ? '<span class="tag">NUEVO</span>' : "";
      var porc = t.porciones ? ' <small>· ' + esc(t.porciones) + "</small>" : "";
      return (
        '<article class="item">' +
        '<div class="item__pic">' + pic + "</div>" +
        '<div class="item__txt">' +
        '<svg class="item__arrow" viewBox="0 0 76 40" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ARROWS[i % 3] + '"/><path d="M10 20 L20 19 M10 20 L14 30"/></svg>' +
        tag +
        '<h3 class="item__name">' + esc(t.nombre) + "</h3>" +
        '<p class="item__desc">' + esc(t.descripcion) + "</p>" +
        '<p class="item__price">S/ ' + esc(t.precio) + porc + "</p>" +
        '<a class="item__buy" href="#contacto" data-pedir="' + i + '">Pedir por WhatsApp →</a>' +
        "</div></article>"
      );
    }).join("");

    menu.addEventListener("click", function (e) {
      var a = e.target.closest("[data-pedir]");
      if (!a) return;
      e.preventDefault();
      var t = CARTA[Number(a.getAttribute("data-pedir"))];
      abrirWhatsApp("Hola Dekorato, quiero pedir: " + t.nombre + ". ¿Está disponible para la fecha que necesito?");
    });
  }

  // ---- Foto principal (opcional) ----
  if (C.fotoPrincipal) {
    var h = document.getElementById("heroFoto");
    if (h) h.innerHTML = '<img class="photo__real" src="' + esc(C.fotoPrincipal) + '" alt="Torta destacada de Dekorato">';
  }

  // ---- QR de Yape (solo si existe el archivo) ----
  if (C.yapeQR) {
    var img = document.getElementById("qrImg");
    var ph = document.getElementById("qrPlaceholder");
    if (img) {
      img.onload = function () { img.hidden = false; if (ph) ph.hidden = true; };
      img.onerror = function () { img.hidden = true; };
      img.src = C.yapeQR;
    }
  }

  // ---- Formulario de cotización → WhatsApp ----
  var form = document.getElementById("cotizar");
  if (form) {
    var distritoBox = document.getElementById("distritoBox");
    var err = document.getElementById("formError");
    var fecha = document.getElementById("f-fecha");
    if (fecha) {
      var hoy = new Date();
      fecha.min = hoy.getFullYear() + "-" + String(hoy.getMonth() + 1).padStart(2, "0") + "-" + String(hoy.getDate()).padStart(2, "0");
    }
    form.addEventListener("change", function (e) {
      if (e.target.name === "entrega") distritoBox.hidden = e.target.value !== "Delivery";
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var nombre = String(d.get("nombre") || "").trim();
      var idea = String(d.get("idea") || "").trim();
      var f = String(d.get("fecha") || "");
      var entrega = d.get("entrega");
      var distrito = String(d.get("distrito") || "").trim();
      var falta = [];
      if (!nombre) falta.push("tu nombre");
      if (!f) falta.push("la fecha del evento");
      if (!idea) falta.push("la descripción de tu torta");
      if (entrega === "Delivery" && !distrito) falta.push("el distrito de entrega");
      if (falta.length) {
        err.textContent = "Falta: " + falta.join(", ") + ".";
        err.hidden = false;
        return;
      }
      err.hidden = true;
      var p = f.split("-");
      var fechaTxt = p[2] + "/" + p[1] + "/" + p[0];
      var lineas = [
        "Hola Dekorato, quiero cotizar una torta personalizada.",
        "",
        "Nombre: " + nombre,
        "Fecha del evento: " + fechaTxt,
        "Ocasión: " + d.get("ocasion"),
        d.get("porciones") ? "Porciones: " + d.get("porciones") : null,
        "Descripción: " + idea,
        "Entrega: " + entrega + (entrega === "Delivery" ? " (" + distrito + ")" : "")
      ].filter(function (x) { return x !== null; });
      abrirWhatsApp(lineas.join("\n"));
    });
  }
})();
