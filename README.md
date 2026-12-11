# VibeSpeak Academy ⚡

**English that hits different.** Plataforma de aprendizaje de inglés práctico con flashcards con audio, *Vocab Wars*, práctica de pronunciación y debates en *English Battle*.

## Estructura del proyecto

- `website/` — Website oficial de VibeSpeak Academy + copia de la app web (`website/app.html`), lista para desplegar en GitHub Pages, Netlify o Vercel.
- `www/` — Código base web de la app móvil para empaquetado con Capacitor 6.
- `server/` — Servidor Node opcional (`server/server.js`) para conectar *English Battle* con la API de Anthropic sin exponer llaves en el cliente.
- `package.json` & `capacitor.config.json` — Configuración de Capacitor 6 para compilar la app Android (`com.vibespeak.academy`).

## Configuración de Formspree (formulario del website)

1. Crea un formulario en [Formspree](https://formspree.io).
2. Copia tu endpoint (por ejemplo `https://formspree.io/f/tuCodigo`).
3. Pégalo en `FORMSPREE_ENDPOINT` al inicio de `website/script.js`.
