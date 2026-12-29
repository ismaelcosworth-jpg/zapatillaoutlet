# Componentes — ZapatillaOutlet landing

## Button
- variants: primary (rojo 3D), dark (azul marino 3D), ghost (blanco con borde), outline-light (borde blanco sobre rojo)
- sizes: sm 40px, md 48px, lg 56px
- states: default, hover (lift -2px), active (press +4px), focus-visible (2px ring accent-2), disabled (opacity .5)
- tokens: accent/on-accent, dark/text-on-dark, radius pill, font sm/700
- a11y: `<a>` o `<button>` reales, foco visible, etiqueta clara

## Logo
- mark: cubo redondeado 3D con `ZO` blanco sobre rojo
- wordmark: Space Grotesk 700, `Outlet` en color de acento según fondo
- estados: default, hover (lift del cubo), focus-visible

## Style card
- variants: samba (azul), gazelle (rojo), nike (azul marino + rojo)
- estructura: número + chip, visual SVG local, título, descripción, tags
- estados: default, hover (lift -8px, rotación sutil), focus-within
- a11y: `<article>`, título `<h3>`, imagen con alt descriptivo

## Value card
- fondo oscuro con borde interior y base 3D
- icono 3D en tile de 64px con gradiente (rojo, azul, rojo brillante, azul cielo)
- estados: default, hover (lift -6px)
- a11y: icono `aria-hidden`, texto real en `<h3>` y `<p>`

## Social button
- 4 variantes: Facebook, TikTok, WhatsApp, YouTube
- 56×56px, radio 18px, gradiente de marca, brillo interior y base 3D
- estados: default, hover (lift -4px + rotación), active (press), focus-visible
- configuración: URLs en `SOCIAL_URLS` dentro de `app.js`
- a11y: `aria-label`, `rel="noopener noreferrer"`, `target="_blank"` solo con URL real

## Mobile menu
- botón hamburguesa con `aria-expanded` y `aria-controls`
- cierra con Escape, click en enlace o resize a desktop
- foco visible en todos los enlaces
