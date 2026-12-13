# tronX (Fases 1 y 2)

Astro 5, CSS con tokens, fuentes autoalojadas (@fontsource: Anton, Space Grotesk, IBM Plex Mono; licencia OFL).

## Ejecutar
```
npm install
npm run dev      # desarrollo
npm run build    # sitio estático en dist/
```

## Qué incluye
- Tokens de color/tipografía y tonos por sección (`src/styles/tokens.css`, `data-tone`), tema alternativo "papel" guardado en localStorage.
- Menú a pantalla completa 01–08: teclado (Esc, foco atrapado), táctil, página actual indicada, sticker reactivo al cursor (solo con mouse).
- Navegación con View Transitions de Astro, footer, indicador de estado (hoy "no disponible"), skip link.
- Páginas provisionales para las 8 rutas; hero provisional en `/`.

## Editar contenido
- Rutas y datos del sitio: `src/data/site.ts`
- Redes: `src/data/social-links.ts` (sin `url` aparece como "pendiente")

## Sin verificar
Solo se comprobó que compila. No se probó en navegador (menú, foco, responsive, tema) ni en dispositivos.

## Pendiente
Fases 3 a 12 (hero 3D, archive, proyectos, about, streams, comunidad, setup, contacto, integraciones, optimización).
