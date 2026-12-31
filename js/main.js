(function () {
  var C = window.DEKORATO || {};
  var CARTA = window.CARTA || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // ---------- Utilidades ----------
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
      return false;
    }
    window.open(url, "_blank", "noopener");
    return true;
  }
  function hoyISO() {
    var h = new Date();
    return h.getFullYear() + "-" + String(h.getMonth() + 1).padStart(2, "0") + "-" + String(h.getDate()).padStart(2, "0");
  }
  function fechaBonita(iso) {
    var p = String(iso || "").split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : "";
  }
  var toastT;
  function toast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove("is-on"); }, 2200);
  }
  function setErr(el, msg) {
    if (!el) return;
    if (msg) { el.textContent = msg; el.hidden = false; } else { el.hidden = true; }
  }

  // ---------- Menú móvil ----------
  var burger = $("#burger");
  var nav = $("#nav");
  if (burger && nav) {
    var cerrarMenu = function () {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Abrir menú");
    };
    burger.addEventListener("click", function () {
      var abierto = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(abierto));
      burger.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) cerrarMenu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarMenu(); });
  }

  // ---------- Textos de config.js ----------
  $$("[data-cfg]").forEach(function (el) {
    var v = C[el.getAttribute("data-cfg")];
    if (v) el.textContent = v;
  });
  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Redes ----------
  function red(id, base, user, nombre) {
    var el = $("#" + id);
    if (!el || !user) return;
    var u = String(user).replace(/^@/, "");
    el.href = base + u;
    el.textContent = nombre + " · @" + u;
    el.hidden = false;
  }
  red("igBtn", "https://instagram.com/", C.instagram, "Instagram");
  red("ttBtn", "https://www.tiktok.com/@", C.tiktok, "TikTok");

  // ---------- Botones generales de WhatsApp ----------
  $$("[data-wa]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      abrirWhatsApp("Hola Dekorato, quiero hacer un pedido.");
    });
  });

  // ---------- Copiar datos de pago ----------
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = String(C[b.getAttribute("data-copy")] || "");
      if (!v || v.charAt(0) === "[") { toast("Aún falta configurar este dato"); return; }
      var ok = function () { toast("Copiado: " + v); };
      var fail = function () { toast("No se pudo copiar. Cópialo a mano: " + v); };
      try {
        navigator.clipboard.writeText(v).then(ok, fail);
      } catch (e) { fail(); }
    });
  });

  // ---------- Carta ----------
  var ARROWS = [
    ["M66 30 C54 8 30 4 10 20", "M20.8 18 L10 20 L14.4 9.9"],
    ["M66 30 C54 30 46 8 32 10 S18 12 10 20", "M20.5 16.8 L10 20 L13.2 9.5"],
    ["M66 12 C50 2 22 6 10 20", "M20.2 16 L10 20 L12.4 9.3"]
  ];
  function picHTML(t) {
    return t.foto
      ? '<img class="photo__real" src="' + esc(t.foto) + '" alt="' + esc(t.nombre) + '" loading="lazy">'
      : '<svg class="photo__iso" viewBox="0 0 1010.7 902.3" aria-hidden="true"><use href="#sym-iso"/></svg>';
  }
  var menu = $("#menu");
  if (menu) {
    menu.innerHTML = CARTA.map(function (t, i) {
      var tag = t.nuevo ? '<span class="tag">NUEVO</span>' : "";
      var porc = t.porciones ? " <small>· " + esc(t.porciones) + "</small>" : "";
      return (
        '<article class="item">' +
        '<button type="button" class="item__pic" data-ver="' + i + '" aria-label="Ver detalles de ' + esc(t.nombre) + '">' + picHTML(t) + "</button>" +
        '<div class="item__txt">' +
        '<svg class="item__arrow" viewBox="0 0 76 40" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="' + ARROWS[i % 3][0] + '"/><path pathLength="1" d="' + ARROWS[i % 3][1] + '"/></svg>' +
        tag +
        '<h3 class="item__name">' + esc(t.nombre) + "</h3>" +
        '<p class="item__desc">' + esc(t.descripcion) + "</p>" +
        '<p class="item__price">S/ ' + esc(t.precio) + porc + "</p>" +
        '<button type="button" class="item__buy" data-ver="' + i + '">Pedir esta torta →</button>' +
        "</div></article>"
      );
    }).join("");
  }

  // ---------- Ventana de pedido por torta ----------
  var dlg = $("#pedido");
  var tortaActual = null;
  function abrirPedido(i) {
    var t = CARTA[i];
    if (!t || !dlg) return;
    tortaActual = t;
    $("#pedidoTitulo").textContent = t.nombre;
    $("#pedidoDesc").textContent = t.descripcion || "";
    $("#pedidoPrecio").innerHTML = "S/ " + esc(t.precio) + (t.porciones ? " <small>· " + esc(t.porciones) + "</small>" : "");
    $("#pedidoFoto").innerHTML = picHTML(t);
    var f = $("#p-fecha");
    f.min = hoyISO();
    setErr($("#pedidoError"), "");
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.documentElement.classList.add("modal-open");
  }
  function cerrarPedido() {
    if (!dlg) return;
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
    document.documentElement.classList.remove("modal-open");
  }
  if (dlg) {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ver]");
      if (b) { e.preventDefault(); abrirPedido(Number(b.getAttribute("data-ver"))); }
    });
    $("#pedidoCerrar").addEventListener("click", cerrarPedido);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) cerrarPedido(); });
    dlg.addEventListener("close", function () { document.documentElement.classList.remove("modal-open"); });
    dlg.addEventListener("change", function (e) {
      if (e.target.name === "pentrega") $("#pDistritoBox").hidden = e.target.value !== "Delivery";
    });
    $("#pedidoEnviar").addEventListener("click", function () {
      var fecha = $("#p-fecha").value;
      var msg = $("#p-msg").value.trim();
      var entrega = ($("input[name=pentrega]:checked", dlg) || {}).value || "Recojo";
      var distrito = $("#p-distrito").value.trim();
      var falta = [];
      if (!fecha) falta.push("la fecha");
      if (entrega === "Delivery" && !distrito) falta.push("el distrito de entrega");
      if (falta.length) { setErr($("#pedidoError"), "Falta: " + falta.join(" y ") + "."); return; }
      setErr($("#pedidoError"), "");
      var l = [
        "Hola Dekorato, quiero pedir: " + tortaActual.nombre + ".",
        "",
        "Fecha: " + fechaBonita(fecha),
        msg ? "Mensaje en la torta: " + msg : null,
        "Entrega: " + entrega + (entrega === "Delivery" ? " (" + distrito + ")" : "")
      ].filter(function (x) { return x !== null; });
      if (abrirWhatsApp(l.join("\n"))) cerrarPedido();
    });
  }

  // ---------- Foto principal (opcional) ----------
  if (C.fotoPrincipal) {
    var h = $("#heroFoto");
    if (h) h.innerHTML = '<img class="photo__real" src="' + esc(C.fotoPrincipal) + '" alt="Torta destacada de Dekorato">';
  }

  // ---------- QR de Yape (solo si existe el archivo) ----------
  if (C.yapeQR) {
    var img = $("#qrImg");
    var ph = $("#qrPlaceholder");
    if (img) {
      img.onload = function () { img.hidden = false; if (ph) ph.hidden = true; };
      img.onerror = function () { img.hidden = true; };
      img.src = C.yapeQR;
    }
  }

  // ---------- Formulario por pasos ----------
  var form = $("#cotizar");
  if (form) {
    var steps = $$(".step", form);
    var lis = $$("#progress li");
    var fill = $("#barFill");
    var prev = $("#prev"), next = $("#next"), send = $("#send");
    var err = $("#formError");
    var cur = 0;
    var fecha = $("#f-fecha");
    if (fecha) fecha.min = hoyISO();

    var val = function () {
      var d = new FormData(form);
      return {
        ocasion: d.get("ocasion"), porciones: String(d.get("porciones") || "").trim(),
        idea: String(d.get("idea") || "").trim(), msg: String(d.get("msg") || "").trim(),
        nombre: String(d.get("nombre") || "").trim(), fecha: String(d.get("fecha") || ""),
        entrega: d.get("entrega"), distrito: String(d.get("distrito") || "").trim()
      };
    };
    function faltantes(n) {
      var v = val(), f = [];
      if (n === 0 && !v.idea) f.push({ id: "f-idea", t: "la descripción de tu torta" });
      if (n === 1) {
        if (!v.nombre) f.push({ id: "f-nombre", t: "tu nombre" });
        if (!v.fecha) f.push({ id: "f-fecha", t: "la fecha del evento" });
        if (v.entrega === "Delivery" && !v.distrito) f.push({ id: "f-distrito", t: "el distrito de entrega" });
      }
      return f;
    }
    function marcar(n) {
      $$("input,textarea", steps[n]).forEach(function (el) { el.removeAttribute("aria-invalid"); });
      var f = faltantes(n);
      f.forEach(function (x) { var el = document.getElementById(x.id); if (el) el.setAttribute("aria-invalid", "true"); });
      return f;
    }
    function resumen() {
      var v = val();
      var filas = [
        ["Ocasión", v.ocasion, 0],
        ["Porciones", v.porciones || "Por definir", 0],
        ["Tu idea", v.idea, 0],
        v.msg ? ["Mensaje en la torta", v.msg, 0] : null,
        ["Nombre", v.nombre, 1],
        ["Fecha", fechaBonita(v.fecha), 1],
        ["Entrega", v.entrega + (v.entrega === "Delivery" ? " (" + v.distrito + ")" : ""), 1]
      ].filter(Boolean);
      $("#resumen").innerHTML = filas.map(function (r) {
        return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + '</dd><button type="button" class="linklike" data-goto="' + r[2] + '">Editar</button></div>';
      }).join("");
    }
    function show(n, dir) {
      cur = n;
      steps.forEach(function (s, i) {
        s.hidden = i !== n;
        s.classList.toggle("is-active", i === n);
        s.setAttribute("data-dir", dir < 0 ? "back" : "fwd");
      });
      lis.forEach(function (li, i) {
        li.classList.toggle("is-on", i === n);
        li.classList.toggle("is-done", i < n);
        if (i === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      if (fill) fill.style.width = ((n + 1) / steps.length) * 100 + "%";
      prev.hidden = n === 0;
      next.hidden = n === steps.length - 1;
      send.hidden = n !== steps.length - 1;
      setErr(err, "");
      if (n === steps.length - 1) resumen();
      var hd = $("h4", steps[n]);
      if (hd && dir !== 0) hd.focus({ preventScroll: true });
    }
    function avanzar() {
      var f = marcar(cur);
      if (f.length) { setErr(err, "Falta: " + f.map(function (x) { return x.t; }).join(", ") + "."); var el = document.getElementById(f[0].id); if (el) el.focus(); return; }
      if (cur < steps.length - 1) show(cur + 1, 1);
    }
    next.addEventListener("click", avanzar);
    prev.addEventListener("click", function () { if (cur > 0) show(cur - 1, -1); });
    form.addEventListener("click", function (e) {
      var g = e.target.closest("[data-goto]");
      if (g) show(Number(g.getAttribute("data-goto")), -1);
      var sb = e.target.closest("[data-delta]");
      if (sb) {
        var inp = $("#f-porciones");
        var v = parseInt(inp.value, 10);
        var d = Number(sb.getAttribute("data-delta"));
        inp.value = isNaN(v) ? (d > 0 ? 10 : "") : Math.max(1, v + d);
      }
    });
    form.addEventListener("change", function (e) {
      if (e.target.name === "entrega") $("#distritoBox").hidden = e.target.value !== "Delivery";
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (cur < steps.length - 1) { avanzar(); return; }
      for (var i = 0; i < steps.length - 1; i++) {
        var f = faltantes(i);
        if (f.length) { show(i, -1); setErr(err, "Falta: " + f.map(function (x) { return x.t; }).join(", ") + "."); return; }
      }
      var v = val();
      var lineas = [
        "Hola Dekorato, quiero cotizar una torta personalizada.",
        "",
        "Nombre: " + v.nombre,
        "Fecha del evento: " + fechaBonita(v.fecha),
        "Ocasión: " + v.ocasion,
        v.porciones ? "Porciones: " + v.porciones : null,
        "Descripción: " + v.idea,
        v.msg ? "Mensaje en la torta: " + v.msg : null,
        "Entrega: " + v.entrega + (v.entrega === "Delivery" ? " (" + v.distrito + ")" : "")
      ].filter(function (x) { return x !== null; });
      abrirWhatsApp(lineas.join("\n"));
    });
    show(0, 0);
  }

  // ---------- Cabecera, botón flotante y menú activo ----------
  var top = $(".top");
  var fab = $("#fab");
  var hero = $("#inicio");
  var fillBar = $("#scrollFill");
  function onScroll() {
    var sy = window.pageYOffset || 0;
    if (fillBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      fillBar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, sy / max) : 0) + ")";
    }
    if (top) top.classList.toggle("is-scrolled", sy > 8);
    if (fab) fab.classList.toggle("is-on", sy > (hero ? hero.offsetHeight * 0.6 : 400) && !window.__enContacto);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  if ("IntersectionObserver" in window) {
    var links = $$(".top__nav a");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target.id === "contacto") { window.__enContacto = en.isIntersecting; onScroll(); }
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["carta", "personalizadas", "como", "contacto"].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }
  // ---------- Sabores: cambian el color de toda la página ----------
  var TEMAS = window.TEMAS || [];
  var fila = $("#flavorsRow");
  if (fila && TEMAS.length) {
    var KEY = "dekorato-tema";
    var meta = document.querySelector('meta[name="theme-color"]');
    var root = document.documentElement;
    var actual = root.getAttribute("data-tema") || "dekorato";
    if (!TEMAS.some(function (t) { return t.id === actual; })) actual = "dekorato";

    fila.innerHTML = TEMAS.map(function (t) {
      return '<button type="button" class="flavor" data-tema="' + t.id + '" aria-pressed="false">' +
        '<span class="flavor__dot">' + t.svg + '</span><span class="flavor__name">' + esc(t.nombre) + "</span></button>";
    }).join("");

    var btns = $$(".flavor", fila);
    var aplicando;
    function aplicar(id, animar) {
      var t = TEMAS.filter(function (x) { return x.id === id; })[0] || TEMAS[0];
      if (animar) {
        document.body.classList.add("theming");
        clearTimeout(aplicando);
        aplicando = setTimeout(function () { document.body.classList.remove("theming"); }, 750);
      }
      if (t.id === "dekorato") root.removeAttribute("data-tema");
      else root.setAttribute("data-tema", t.id);
      if (meta) meta.setAttribute("content", t.mint);
      btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-tema") === t.id)); });
      return t;
    }
    aplicar(actual, false);

    fila.addEventListener("click", function (e) {
      var b = e.target.closest(".flavor");
      if (!b) return;
      var t = aplicar(b.getAttribute("data-tema"), true);
      try { localStorage.setItem(KEY, t.id); } catch (err) {}
      toast("Sabor: " + t.nombre);
    });
  }
})();
