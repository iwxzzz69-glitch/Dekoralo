# Dekorato · sitio web

Sitio estático (HTML + CSS + JS), sin instalación ni servidor. Se despliega tal cual en Vercel.

## Qué editar (todo lo demás no hace falta tocarlo)
- `js/config.js` → WhatsApp, Instagram, TikTok, dirección, horario, datos de Yape y cuenta.
  - `whatsapp` va con código de país y sin signos: `"51987654321"`. Mientras esté vacío, los botones de WhatsApp avisan que falta configurarlo.
- `js/carta.js` → las 8 tortas: nombre, descripción, precio, porciones y foto.
- `images/` → sube aquí las fotos (JPG, ~1000 px de ancho) y escribe su ruta en `carta.js`, ej. `foto: "images/chocolate.jpg"`.
- `assets/yape-qr.png` → sube tu QR de Yape con ese nombre y aparece solo.
- Foto de portada (opcional): agrega `fotoPrincipal: "images/portada.jpg"` en `js/config.js`.

## Animaciones e interacción
- Las animaciones usan GSAP y ScrollTrigger (librería gratuita, incluida en `assets/vendor/`, no necesita internet). Están en `js/animations.js`.
- Si el visitante tiene activado "reducir movimiento" en su teléfono o computadora, la página se muestra sin animaciones.
- Para quitar todas las animaciones, borra la línea `<script src="js/animations.js" defer></script>` de `index.html`.
- Al tocar una torta de la carta se abre una ventana para pedirla con fecha, mensaje en la torta y entrega.
- El formulario de personalizadas tiene 3 pasos (tu torta, fecha y entrega, resumen).
- Una barra de progreso arriba se llena mientras bajas por la página, y en "Cómo pedir" una línea une los 3 pasos y se llena con el desplazamiento.
- El botón "Pedir" flotante aparece al bajar y se oculta en la sección de contacto.

## Sabores (cambio de color de la página)
- Encima de la carta hay una fila de botones, uno por sabor, con el dibujo de su torta. Al tocar uno, toda la página cambia de color (red velvet = rojo y blanco, chocolate = marrón, etc.). Se queda guardado en el navegador del visitante.
- Los dibujos y nombres están en `js/temas.js`. Los colores de cada sabor están al final de `css/styles.css`, en los bloques `html[data-tema=...]`.
- Para agregar un sabor: una línea nueva en `js/temas.js` y un bloque nuevo de colores en el CSS con el mismo `id`.
- Cada tema define 5 colores: fondo (`--mint`), fondo suave (`--mint-soft`), color fuerte (`--teal`), color del texto sobre el fuerte (`--on-accent`, negro o blanco) y color del logo (`--logo`). Los bordes negros y las tarjetas blancas no cambian, así todos los temas se ven con la misma marca.
- Para quitar el selector: borra el bloque `<div class="flavors" ...>` de `index.html`.

## Cómo funciona el pedido
- Cada torta de la carta abre una ventana; al confirmar, se abre WhatsApp con el mensaje "quiero pedir: …", la fecha, el mensaje en la torta y la entrega.
- El formulario "Cotiza tu torta" arma el mensaje y abre WhatsApp. No hay servidor ni base de datos: no se guarda nada.
- El pago es manual por Yape o transferencia (el cliente envía la captura por WhatsApp).

## Publicar en Vercel
Opción A (la más simple, sin código):
1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com → Add New → Project → importa el repositorio.
3. Framework Preset: "Other". Build command y Output directory: déjalos vacíos. Deploy.
4. Cada vez que cambies un archivo en GitHub, Vercel actualiza la página sola.

Opción B (desde la computadora): instala Node, abre la carpeta en una terminal y ejecuta `npx vercel` (la primera vez pide iniciar sesión), luego `npx vercel --prod`.

Dominio propio: Vercel → Project → Settings → Domains.

## Vista previa al compartir
La imagen `og-image.png` es la que aparece cuando alguien envía el enlace por WhatsApp. Después del primer despliegue, en `index.html` cambia `TU-DOMINIO` (en la línea `og:image`) por la dirección real, por ejemplo `dekorato.vercel.app`, y vuelve a desplegar.

## Pendiente
- Fotos reales, precios y porciones.
- Número de WhatsApp, usuarios de redes, dirección y horario.
- QR y datos de Yape / cuenta bancaria.
- Fuente de la marca "Star Avenue": no se pudo cargar desde Google Fonts. Se usa Yeseva One como reemplazo; si hay archivo de fuente con licencia, se puede agregar en `css/styles.css`.
