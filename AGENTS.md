# Guía de trabajo del portafolio

Aplica a todo el repositorio. Consulta el [seguimiento](docs/ROADMAP.md) antes de empezar. La lista organiza trabajo futuro; no es una orden de ejecutar todas las fases.

## Decisiones del propietario · 17/12/2026

- **1C · Dos públicos.** El portafolio presenta experiencia, proyectos, CV y contacto a reclutadores. Servicios explica soluciones y busca captar clientes para trabajos remunerados. Mantén ambos recorridos separados y conectados.
- **2B · Evolución visual.** Conserva el fondo oscuro, los acentos azul y turquesa y la jerarquía tipográfica. Mejora legibilidad, navegación y composición sin sustituir la identidad.
- **3B · Idiomas.** Portafolio en español e inglés; servicios en español. HTML estático en `/` y `/en/` con enlaces de idioma independientes de JavaScript. No enlaces rutas aún inexistentes. Desde inglés identifica el destino de servicios como español.
- **4B · Flujo profesional.** Cambios acotados, ramas de trabajo, pruebas de regresión, revisión y CI/CD. Distingue las herramientas disponibles de las previstas.
- **5B · Autonomía.** Resuelve las decisiones técnicas rutinarias dentro del encargo. Consulta decisiones de alto impacto no cubiertas: cambio de plataforma, rediseño completo, costes recurrentes, publicación de datos o acciones destructivas. No publiques ni despliegues fuera del alcance autorizado.

## Dónde intervenir

- Astro estático, TypeScript estricto, CSS nativo, npm y Vercel. Parte de [las páginas](src/pages/), el [layout](src/layouts/Layout.astro) y los [estilos](src/styles/global.css). No recrees la web HTML anterior ni edites salidas generadas, cachés o dependencias instaladas.
- Mantén los datos compartidos en [site.ts](src/data/site.ts). Para URL absolutas usa el origen de [Astro](astro.config.mjs). Revisa canonical, sitemap y robots al cambiar rutas o dominio.
- Edita los [proyectos](src/content/projects/) y su [esquema](src/content.config.ts), no copias de tarjetas. Usa capturas locales de [src/assets/projects](src/assets/projects/) con ruta relativa desde cada Markdown para que Astro genere tamaños WebP. Comprueba imagen, descripción ES/EN, categoría, orden y enlaces disponibles. Ordena antes de limitar resultados. Distingue repositorio de demostración.
- Por decisión del propietario, conserva el teléfono en el CV público y el enlace de WhatsApp en servicios. No amplíes su publicación a otros lugares sin autorización.
- El propietario confirmó el permiso para las webs, capturas y descripciones actuales de SysDental, Lisbeth Estética y AF21OPCION. No lo extrapoles a material nuevo. Conserva el recorte de SysDental sin datos fiscales.
- Al cerrar cada proceso de selección, revisar los mensajes individualmente y eliminar los innecesarios, sin aplicar el plazo de servicios. Las consultas de servicios se gestionan personalmente para responder y presupuestar. No reutilices mensajes para marketing ni los envíes a una IA. La asistencia futura para comunicación sigue siendo una propuesta. Para consultas de servicios sin contrato se acordó un máximo de seis meses desde el último intercambio, sin prometer borrado automático.
- EventoTech enlaza a su web pública, no al repositorio. MisHoras conserva su ficha, pero su código es privado por decisión del propietario: no publiques código ni enlaces al repositorio.
- No inventes clientes, responsabilidades, métricas, credenciales, precios ni testimonios. No expongas secretos, capturas sensibles ni datos privados en HTML, registros o analítica.
- Extrae componentes, datos y scripts cuando reduzcan duplicación. Justifica dependencias nuevas. Conserva el bloqueo de versiones al usar npm.

## Cómo entregar un cambio

1. Revisa `git status --short --branch`, el código afectado y la tarea correspondiente. Respeta cambios ajenos. Comprueba la rama de destino antes de integrar; no supongas cuál publica producción.
2. Para fallos, reproduce el problema y conserva una prueba cuando sea viable. Evita mezclar correcciones con reformateos generales.
3. El contenido debe ser visible de entrada. Por ejemplo, si falla el almacenamiento del idioma, mantén el HTML legible; no ocultes todas las secciones esperando al observador. Menús, CV y contacto deben ser accesibles en móvil y con teclado. Respeta movimiento reducido.
4. Consulta [package.json](package.json). En un entorno limpio usa `npm ci`; para desarrollo, `npm run dev`. Para cambios de sitio ejecuta `npm run build` y revisa el resultado con `npm run preview`. Usa Node 24 como en CI. Ejecuta `npm run validate` para tipos, ESLint, formato, build y pruebas con preview (Edge en Windows o Chromium en Linux, además de Firefox y WebKit). Consulta la [preparación local](README.md). Al terminar, detén los servidores que hayas iniciado y comprueba que sus puertos se liberaron. No detengas procesos ajenos. Para documentación comprueba rutas, enlaces y estado de Git.
5. Si cambia la interfaz, comprueba los recorridos afectados en móvil y escritorio, ambos idiomas del portafolio y servicios cuando comparta componentes. Verifica consola, foco, enlaces y ausencia de desbordamiento. No confundas una compilación anterior con una prueba nueva.
6. **Actualiza [ROADMAP.md](docs/ROADMAP.md) en el mismo cambio** al completar una tarea. Marca solo lo verificado, con fecha y evidencia breve. Deja abierto lo parcial, indicando qué falta. Si cambian las decisiones permanentes, actualiza esta guía.
7. Revisa el diff y comunica cambios, pruebas realizadas, fallos preexistentes y comprobaciones pendientes. No declares éxito en producción basándote únicamente en pruebas locales.
