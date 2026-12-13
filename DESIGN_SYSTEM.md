# Acabado visual compartido — diciembre 2026

La pasada de acabado autorizada conserva el contenido y usa los tokens `--portfolio-*` de `site-polish.css`: IBM Plex Sans para texto e interfaz de 16 px, Mono de 12 px para metadatos, títulos de 32/28 px, margen compartido de 24/16 px y radios de 4 px. El About tiene estudios visuales propios; las portadas de proyectos usan proporción 3:4. La firma permanece únicamente en la barra inferior al abrir el menú. La capa del menú controla el fondo y conserva la geometría de abrir/cerrar. Una sola transición por vista; respetar movimiento reducido. Versionar las referencias a los archivos compartidos modificados para publicar una revisión visual coherente.

# Dirección editorial autorizada — diciembre 2026

El About adopta una narrativa personal basada en el CV: enfoque, práctica y recorrido. El ticker conecta enfoque y práctica. Tono sobrio; sin afirmaciones comerciales inventadas ni CTAs agresivos. IBM Plex Sans y Mono, fondo oscuro y espacio generoso.

Inglés por defecto en las rutas principales; español en `/es/`. `public/assets/translations.js` contiene las traducciones editoriales. `src/lib/localize.js` genera HTML inglés estático; `site-language.js` traduce contenido dinámico y conserva enlaces locales. Nunca traducir nombres de proyectos o datos internos de filtros.

Navegación mediante clic o teclado, con EN / ES dentro del menú. En móvil, cerrar ocupa exactamente el rectángulo de abrir. Objetivos táctiles de 44 px. Desplazamiento de secciones con aceleración y desaceleración, cancelable por el usuario y con compensación del encabezado. Cambios de página con fundido breve, sin ocultar contenido permanentemente. Respetar movimiento reducido en toda interacción.

# Migración fiel del portafolio — diciembre 2026

La petición explícita del autor de replicar Webflow prevalece para las cuatro rutas migradas. Su referencia vigente es `/style-guide/`: IBM Plex Sans y Mono, interfaz oscura y arte original. La réplica publicada es la base; la dirección editorial y los ajustes posteriores autorizados arriba prevalecen. El sistema anterior permanece abajo como referencia histórica para los componentes no utilizados en la réplica.

# Design system v0.11 — mandatory
Quiet interface. Intentional composition. Soft motion.
References: PORTO ROCHA (editorial sophistication), Koto (precision), Polar (immersive interaction).
- Three type levels only: title 32/28 px, text and UI 16 px, metadata 12 px. Geist Regular predominates; Geist Mono reserved for technical metadata, dates and indices. Establish hierarchy through spacing, position and contrast rather than extra sizes.
- Strictly achromatic palette: white #FFFFFF, gray 50 #F5F5F5, 100 #EBEBEB, 200 #D9D9D9, 400 #A3A3A3, 500 #737373, 700 #404040, 900 #171717, black #000000. No accent or tinted grays. White dominates; project artwork supplies color. Rectangles only; radii 0, 2, 4 px. No circles, pills, gratuitous shadows or gradients.
- Shared alignment: desktop 12 columns / 48 px margins / 16 px gutters; tablet 8 / 32 / 16; mobile 4 / 16 / 8. Controlled asymmetry on the grid.
- **Mandatory equal padding:** every framed component has identical padding on all four sides, including nested frames. Use a single padding value; never unequal horizontal/vertical insets. Badge 4, small button 8, button 12, card 16, compact menu 8, content frame 24, panel 32 px. Page margins and unframed section rhythm are separate.
- Intentional imagery: narrative purpose, deliberate crop and sequence; ratios 16:9, 4:3, 3:4, 1:1. No filler.
- Motion: hover 200 ms, state 250 ms, reveal 450 ms, project 600 ms; gentle easing, no bounce, aggressive zoom or scroll hijacking. Keyboard navigation, visible focus, reduced motion, manual story controls.
- Import shared global CSS through BaseLayout. Use ds-shell, ds-grid, ds-frame and component primitives. Do not override tokens with arbitrary values.
- Review every new page at desktop/tablet/mobile and verify equal computed padding for framed elements before merging.

- UI primitives: navigation, primary/secondary/outline/ghost buttons, links, disclosure dropdowns, segmented controls, inputs and dividers. Use native keyboard behavior and visible focus. Avoid unnecessary controls.

- Never expose platform-native popup styling, blue selection, default search decorations or OS-specific control icons in portfolio UI. Use shared custom select with accessible keyboard navigation, monochrome focus and selection, rectangular geometry, equal padding and text-only affordances. Native semantics remain wherever they do not compromise visual consistency.

- No interface icons, arrows, chevrons, checkmarks or decorative symbols. Use text labels, typographic contrast and underlining. Prefer unframed editorial navigation, filters and project media. Only retain containers when function requires them. Precision is an execution criterion, not visible brand copy.

- Compact dropdowns and selects: 8 px uniform panel inset, 8 px uniform option inset, 4 px row gap. Do not stack large container and row padding.

- Square-first geometry: compact buttons have a minimum width equal to their height (line-height plus twice the uniform inset). Wider labels extend horizontally; never use vertically elongated buttons. Explicit square controls use aspect-ratio 1:1.

- Badges: Geist Mono 12px, line-height 1, equal 4px padding, centered content, 2px radius, minimum square geometry. Verify optical spacing in the rendered font, not just computed padding.
