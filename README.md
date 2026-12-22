# Portafolio — Martin Cabrera

Sitio web estático (sin costo) publicado con GitHub Pages.

## Cómo actualizar el contenido
Todo el contenido está en **`content.js`**: reel, email, redes, CVs, y los trabajos de cada página.
Las instrucciones para editarlo están al principio de ese archivo.

## Páginas (links para compartir)
- `/animation/` — Animación
- `/storyboard/` — Storyboard
- `/concept-art/` — Concept Art
- `/backgrounds/` — Fondos
- `/illustration/` — Ilustración
- `/contact/` — Contacto y CVs

Agrega `?lang=es` al final de cualquier link para abrirlo en español.

## Agregar un idioma (francés, japonés, chino)
1. En `assets/js/i18n.js`, copia el bloque `en`, cambia la clave (`fr`, `ja`, `zh`) y traduce.
2. En `content.js`, agrega la traducción a cada texto: `{ "en": "...", "es": "...", "fr": "..." }`.
   Si falta una traducción, se muestra el inglés.
