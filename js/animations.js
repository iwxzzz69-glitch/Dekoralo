// Animaciones con GSAP + ScrollTrigger (archivos locales en assets/vendor).
// Si el visitante prefiere menos movimiento, o si GSAP no carga, la página se ve igual, sin animaciones.
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!window.gsap || !window.ScrollTrigger || reduce) return;
  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);
  var q = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var once = function (trigger, start) { return { trigger: trigger, start: start || "top 88%", once: true }; };

  // ----- Portada -----
  var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.from(".hero .pill", { y: 20, opacity: 0, duration: 0.5 })
    .from(".hero h1", { y: 40, opacity: 0, duration: 0.8 }, "-=0.2")
    .from(".hero .lead", { y: 24, opacity: 0, duration: 0.6 }, "-=0.5")
    .from(".hero .row .btn", { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.4")
    .from(".hero .chips li", { scale: 0.8, opacity: 0, stagger: 0.08, duration: 0.4, ease: "back.out(2)" }, "-=0.3")
    .from(".photo--hero", { scale: 0.88, rotate: -3, opacity: 0, duration: 0.9 }, 0.2)
    .from(".stamp", { scale: 0, rotate: -120, opacity: 0, duration: 0.8, ease: "back.out(1.8)" }, "-=0.4");
  tl.eventCallback("onComplete", function () {
    gsap.to(".stamp", { rotate: "+=8", duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });

  gsap.to(".photo--hero", {
    yPercent: -5, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  // Confeti flotante
  q(".sprinkles .sp").forEach(function (el, i) {
    gsap.from(el, { scale: 0, opacity: 0, duration: 0.6, delay: 0.5 + i * 0.07, ease: "back.out(2)" });
    gsap.to(el, {
      y: gsap.utils.random(-16, 16), x: gsap.utils.random(-10, 10), rotate: gsap.utils.random(-40, 40),
      duration: gsap.utils.random(2.2, 4), ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.2
    });
    gsap.to(el, {
      yPercent: gsap.utils.random(-120, 120), ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  });

  // ----- Títulos de sección -----
  q(".head").forEach(function (h) {
    gsap.from(h.children, { y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out", scrollTrigger: once(h) });
  });

  // ----- Carta -----
  q(".item").forEach(function (item, i) {
    var izq = i % 2 === 0;
    var st = once(item, "top 85%");
    gsap.from(q(".item__pic", item), { xPercent: izq ? -70 : 70, rotate: izq ? -120 : 120, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: st });
    var txt = q(".item__txt > *:not(.item__arrow)", item);
    gsap.from(txt, { y: 24, opacity: 0, duration: 0.6, stagger: 0.07, delay: 0.15, ease: "power3.out", scrollTrigger: st });
    var paths = q(".item__arrow path", item);
    gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.to(paths[0], { strokeDashoffset: 0, duration: 0.7, delay: 0.25, ease: "power1.inOut", scrollTrigger: st });
    gsap.to(paths[1], { strokeDashoffset: 0, duration: 0.25, delay: 0.9, ease: "power1.out", scrollTrigger: st });
  });

  // ----- Personalizadas -----
  gsap.from(".custom__text > *", { y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out", scrollTrigger: once(".custom") });
  gsap.from(".form", { x: 50, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: once(".custom") });

  // ----- Cómo pedir: línea de tiempo que se llena al bajar -----
  gsap.from(".timeline .card", { y: 50, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power3.out", scrollTrigger: once(".timeline") });
  var mm = gsap.matchMedia();
  function lineaDeTiempo(eje) {
    var nodos = q(".tl__node"), lineas = q(".tl__line b");
    var from = {}; from[eje] = 0;
    var to = {}; to[eje] = 1; to.ease = "none"; to.duration = 1;
    var tl2 = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 0.5 }
    });
    gsap.set(nodos.slice(1), { "--lit": 0 });
    gsap.set(lineas, from);
    nodos.forEach(function (n, i) {
      if (i > 0) tl2.to(n, { "--lit": 1, duration: 0.25 });
      if (lineas[i]) tl2.to(lineas[i], to);
    });
  }
  mm.add("(min-width: 861px)", function () { lineaDeTiempo("scaleX"); });
  mm.add("(max-width: 860px)", function () { lineaDeTiempo("scaleY"); });

  // ----- Pagos -----
  gsap.from(".pay__text > *", { y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out", scrollTrigger: once(".pay") });
  gsap.from(".paycard", { y: 50, rotate: 3, opacity: 0, duration: 0.9, ease: "back.out(1.4)", scrollTrigger: once(".pay") });

  // ----- Contacto -----
  gsap.from(".contact > *", { y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out", scrollTrigger: once(".contact") });
  gsap.from(".foot__in > *", { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, scrollTrigger: once(".foot", "top 98%") });

  window.addEventListener("load", function () { window.ScrollTrigger.refresh(); });
})();
