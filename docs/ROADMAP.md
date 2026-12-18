# Portafolio · Seguimiento de mejoras

Base: auditoría de 17/12/2026 sobre `4e469e0`, revisada tras `4e1c7d8`. [Decisiones y forma de trabajo](../AGENTS.md).

**Cómo mantenerlo:** cambia `[ ]` por `[x]` cuando se cumpla el criterio de la línea. Añade al final fecha y evidencia (prueba, resultado o commit). Si falta algo, conserva la casilla abierta y anota el bloqueo. Reabre la tarea si reaparece el fallo. Las propuestas opcionales no bloquean la entrega.

## Última validación · 18/12/2026

- 18/12/2026 · Menú «Servicios» / «Services (Spanish)» y contacto «Hablemos por WhatsApp». Destinos sin cambios. Validación local: 117/117 pruebas superadas, incluidos móvil y escritorio.

**Seguimiento local: 37 de 48 tareas completadas (77,1 %).** De las 11 abiertas, 6 corresponden al portafolio y 5 al asistente de IA opcional, aún no aprobado. Última producción verificada: 37c3567.

**Validación local:** npm run validate con Node 24: tipos, ESLint, formato, compilación, tamaños y 120/120 pruebas en Edge, Firefox y WebKit. En Windows se fijaron tres procesos tras repetirse con cuatro el timeout de Firefox en la navegación móvil a 375 px. Sin ampliar tiempos ni cambiar la concurrencia de Linux. Pendiente verificar estas medidas en GitHub.

| Cambios integrados en develop | Commits |
|---|---|
| Privacidad, cabeceras y auditoría de caché | `a70d218`, `870fb82` |
| Formato en Windows, retrato adaptable y estabilidad del menú móvil | `833d1d0`, `64efceb` |
| Foco y nombres accesibles de las secciones | `b5b2237` |
| Perfil bilingüe contrastado con el CV, SEO y página 404 | `c8f67bc` |
| Cinco casos de estudio bilingües sin dependencia de JavaScript | `632f7cc` |

**Despliegue verificado:** GitHub registra Preview para develop (61a3b79) y Production para la integración en main (37c3567), ambos con éxito. Los árboles Git coinciden. En [el sitio publicado](https://portafolio-rouge-nine-49.vercel.app/) funcionan el menú móvil, las tres URL canónicas y los cinco casos en cada idioma. Los casos de clientes ya son públicos. El propietario confirma el permiso para mostrar las webs; el alcance se recoge en el apartado 7.

**Siguiente revisión:** tras publicar el filtro actualizado, comprobar Analytics con una sesión normal y verificar la propiedad en Search Console. Los errores 404 anteriores de /en/ y /sitemap-index.xml quedaron resueltos.

### Historial de validaciones anteriores

- feat/privacy-headers: [prueba local](../tests/privacy.spec.ts) en Edge, Firefox y WebKit con cabeceras simuladas y script de Analytics interceptado. El filtro omite consultas y fragmentos, rechaza orígenes ajenos y rutas desconocidas; la petición del script solo refiere el origen. La 404 no activa Analytics. Pendiente verificar en Vercel las cabeceras, el bloqueo de marcos y el tráfico real antes de cerrar las tareas de privacidad.

- feat/services-contact: npm run validate (Node 24) superado, 78/78 pruebas locales en Edge, Firefox y WebKit.

- EventoTech: web pública verificada (HTTP 200) en lugar de GitHub. MisHoras: ficha sin enlace al código privado por decisión del propietario. 72/72 pruebas locales en tres navegadores.

- fix/project-links: npm run validate superado con Node 24, 69/69 pruebas en Edge, Firefox y WebKit.

- BonTrato: BonSell respondió HTTP 200 sin sesión. Enlace verificado en ES, EN y servicios; 60/60 pruebas locales. EventoTech y MisHoras devolvieron 404.

- test/cross-browser: npm run validate (Node 24) pasó 57/57 pruebas locales en Edge, Firefox y WebKit. Se corrigió el foco del enlace de salto en WebKit. Pendientes lector de pantalla y ejecución remota.

- feat/visual-accessibility: npm run validate con Node 24, 16/16 pruebas en Edge. Verificados salto al contenido, foco, movimiento reducido y metadatos. En esa ejecución solo se probó Edge. El fondo permanece estático, sin observadores ni seguimiento del puntero.

- feat/portfolio-components: npm run validate con Node 24, 13 pruebas en Edge y auditoría npm sin alertas. La ejecución remota sigue pendiente.

- Rama local chore/astro-security: Node 24.24.0, npm 10.9.3, Astro 7.5.2 y TypeScript 6.0.3. npm ci completado con aviso de limpieza EPERM en Windows. tsc --noEmit, Astro Check, formato, build y 11 pruebas en Edge correctos. El barrido parcial de axe no acredita conformidad WCAG completa.
- Objetivo de CI: Node 24 por requisitos de sitemap y undici superiores al Node local. Flujo de PR creado, pendiente de ejecución remota. ESLint integrado en la validación local y en el comando de CI.
- Seguridad: npm audit pasó de 11 alertas a 0. Se retiró el bloqueo de Vite 7. Revisar los overrides de esbuild, css-what y yaml cuando sus consumidores admitan versiones corregidas. SVGO procesó correctamente un SVG con reglas CSS. Astro Check 0.9.9 y language-server 2.16.7 evitan el fallo convertToTsx observado con 0.9.12 y 2.17.4 en Windows. Antes de retirar estas restricciones repetir instalación, auditoría y validación.
- Sitemap automático, robots y 404 generados. Verificar alojamiento, analítica y cabeceras antes de cerrar las tareas de producción.

## 0 · Decisiones y diagnóstico

- [x] Acordar públicos, identidad, idiomas, metodología y autonomía. 17/12/2026 · Respuestas 1C, 2B, 3B, 4B y 5B.
- [x] Registrar reglas y seguimiento. 17/12/2026 · Guía raíz y este documento.
- [x] Reproducir el fallo del idioma. 17/12/2026 · Simulación aislada: lectura bloqueada, escritura fallida o idioma «fr» impiden iniciar el observador; «es» funciona. No equivale a una prueba en navegador.
- [x] Establecer referencia reproducible. 18/12/2026 · Copia limpia de 89ff690, Node 24.24.0, npm 10.9.3 y Astro 7.5.2. npm ci instaló 391 paquetes con aviso de limpieza EPERM en wasi-threads; compilación correcta. [Referencia visual](../README.md#referencia-visual-reproducible): seis capturas en Edge a 375 y 1440 px, sin desbordamiento ni errores de página o consola. HTML sin comprimir ES/EN/servicios: 26.867/26.156/20.825 bytes; CSS y JS externos: 11.979 bytes. No confundir con transferencia inicial.

## 1 · Estabilización prioritaria

- [x] **P0.** Evitar contenido invisible. En navegador probar JS desactivado, lectura y escritura bloqueadas, idioma inválido y ausencia de IntersectionObserver. En todos los casos se leen portada, proyectos y contacto. 17/12/2026 · Playwright: cinco condiciones adversas superadas.
- [x] **P1.** Restituir navegación móvil en ambas páginas. Probar a 375, 800 y 801 px: se llega a secciones, servicios, CV, contacto y vuelta al inicio. Si hay menú desplegable, verificar Escape, foco y estado anunciado. 17/12/2026 · Edge: navegación, Escape, foco, CV y contacto verificados entre 320 y 1440 px.
- [x] **P1.** Ordenar antes de elegir las cinco demostraciones. Verificar con los datos actuales que SysDental aparece primero por prioridad y que alterar el orden de entrada no cambia la selección. 17/12/2026 · SysDental primero en preview; prueba con entradas invertidas.
- [x] Cubrir los tres recorridos anteriores con pruebas de regresión automatizadas. 17/12/2026 · 11 pruebas locales superadas con npm run validate.

## 2 · Migración y configuración

- [x] Retirar el HTML anterior y ocho capturas duplicadas de la raíz. 17/12/2026 · Commit `4e1c7d8`; se conservan los recursos públicos.
- [x] Comparar la versión histórica con Astro para detectar funciones útiles perdidas. 18/12/2026 · Frente al HTML de 4e469e0, se recuperaron Kooyman, los cuatro idiomas del CV y las anclas #main y #hero. Se mantiene la identidad oscura sin recuperar el selector de tema; el selector ES/EN usa rutas estáticas. Compilación nueva: [enlaces internos, siete anclas históricas y PDF sin JavaScript](../tests/discovery.spec.ts), [imágenes adaptables](../tests/portfolio.spec.ts) y tres rutas verificadas. Idiomas sin desbordamiento en Edge a 375 y 1440 px.
- [x] Declarar versiones compatibles de Node y npm, revisar la justificación del override de Vite y comprobar instalación reproducible. 17/12/2026 · npm ci y npm run validate correctos con Node 24 y Vite 8.
- [x] Centralizar perfil, disponibilidad, experiencia, redes, CV y contacto. Comprobar ambas páginas con WhatsApp configurado y sin él. 17/12/2026 · Pruebas con número y build alternativo sin número: las tres páginas conservan correo y no generan enlaces wa.me.
- [x] Unificar el origen del sitio. Verificar que cambiarlo en un punto actualiza canonical, Open Graph, sitemap y robots. 17/12/2026 · Build alternativo con --site: origen nuevo en las tres rutas, robots y los tres XML sin referencias al anterior.

## 3 · Código, pruebas e integración

- [x] Separar cabecera, pie y tarjetas reutilizadas; extraer datos, traducciones y comportamiento de las páginas. Comparar antes y después sin rediseñar. 17/12/2026 · Componentes Header, Footer y ProjectCard y módulo profile compartidos. Pruebas de navegación antes y después en las tres rutas.
- [x] Organizar CSS compartido y específico; aplicar formato legible a Astro, TypeScript y estilos. 17/12/2026 · Estilos de navegación encapsulados y formato validado con Prettier.
- [x] Configurar Astro Check, ESLint y Prettier para Astro. Documentar comandos reales y comprobar que detectan errores. 17/12/2026 · npm run check, npm run lint y npm run format:check. ESLint detectó una variable sin usar por stdin; Prettier detectó formato incorrecto antes de corregirlo.
- [x] Configurar Playwright y axe-core. Definir una validación conjunta de tipos, formato, lint, build y pruebas. 17/12/2026 · npm run validate superado con 13 pruebas y barrido axe parcial.
- [x] Documentar instalación, arquitectura, ramas, revisión, previews, despliegue y recuperación. 18/12/2026 · [Guía de entrega y recuperación](../README.md#organización-y-entrega). Las referencias remotas y los estados de vercel[bot] coinciden: main 37c3567 en Production, develop 61a3b79 en Preview, ambos correctos. No se modificó la configuración de Vercel ni se ensayó un rollback real.
- [ ] Ejecutar las comprobaciones en GitHub Actions para PR y verificar que un fallo se comunica sin publicar producción. 18/12/2026 · [Validación de la PR 2](https://github.com/Eliasmalx/Portafolio/actions/runs/50285834838) correcta en 61a3b79. No se ha observado una ejecución fallida.

## 4 · Accesibilidad y diseño adaptable

- [x] Revisar ambas páginas a 320, 375, 768, 800, 801, 1024 y 1440 px, con zoom y textos largos. Sin recortes, desplazamiento lateral ni botones flotantes tapando contenido. 17/12/2026 · Edge: tres rutas, siete anchos y zoom CSS 100/200 % con correo largo sin desbordamiento horizontal. Revisión visual a 375 y 1366 px; WhatsApp ya no se superpone.
- [ ] Añadir salto al contenido y revisar teclado, orden y visibilidad del foco, contraste, encabezados, etiquetas, alternativas de imágenes y lector de pantalla. Documentar revisión manual y automática frente a WCAG 2.2 AA.
  - 18/12/2026 · Se reprodujo en Edge en las tres rutas: Enter desplazaba la página sin enfocar la sección. Los destinos del menú ahora reciben el foco sin añadir paradas a Tab y usan su título como nombre accesible. [Pruebas de navegación](../tests/accessibility.spec.ts) a 375 y 1440 px: axe, foco, nombre accesible, contorno y posición bajo la cabecera.
  - 18/12/2026 · WebKit a 375 px omitía el primer enlace al pulsar Tab desde Contacto. Corregido y verificado el foco visible en cada enlace de la sección en las tres rutas, a 375 y 1440 px, en Edge, Firefox y WebKit. Validación: 120/120. Preview de Edge sin errores ni desbordamiento en las seis vistas; tamaños dentro de los límites.
  - 18/12/2026 · [Contraste del foco](../scripts/audit-focus.mjs): Edge 159, tres rutas a 375 y 1440 px, movimiento reducido. Mínimo observado de 12,18:1 en 30 controles de portada y contacto contando ambas anchuras. Muestreo de los cuatro lados, no de todo el contorno.
  - 18/12/2026 · [x] Lector de pantalla: el propietario completó la revisión manual propuesta para el portafolio en español e inglés y servicios sin detectar incidencias. Navegador y lector no especificados.
  - 18/12/2026 · Con movimiento y puntero sobre los botones, la muestra del segundo botón de servicios a 375 px alcanzaba el botón anterior (1,45:1). Tras separar filas: 13,04:1. Mínimo de las seis vistas: 12,18:1 con `npm run audit:focus -- --motion`. Pendiente revisar visualmente los demás controles. Estas pruebas no acreditan por sí solas conformidad WCAG 2.2 AA.
- [x] Respetar movimiento reducido en ambas páginas, incluido desplazamiento suave y efectos del puntero. Verificar en Chromium, Firefox y WebKit. 17/12/2026 · Tres motores y tres rutas: fondo estático sin observadores, sin animación ni desplazamiento suave en movimiento reducido tras mover el puntero y navegar a contacto.

## 5 · Rendimiento

- [x] Generar capturas adaptables con dimensiones y formatos optimizados. Comparar bytes transferidos y legibilidad; los 5,69 MB originales son inventario, no descarga inicial. 17/12/2026 · Seis imágenes de portada forzadas a cargar en Edge, DPR 1: de 3.853.250 bytes a 69.332 (375 px) y 102.264 (1440 px). WebP con dimensiones; revisión visual de SysDental en escritorio: texto secundario pequeño a escala de tarjeta.
- [x] Limitar el efecto del puntero a su contenedor, corregir coordenadas y detener observadores innecesarios. Comprobar al desplazar la página. 17/12/2026 · Tres motores y tres rutas: fondo estático sin observadores, sin animación ni desplazamiento suave en movimiento reducido tras mover el puntero y navegar a contacto.
  - 18/12/2026 · Restauradas las entradas progresivas y la luz del hero. [Pruebas de movimiento](../tests/motion.spec.ts) en las tres rutas y motores: coordenadas tras desplazar, salida del puntero, cambio de preferencia en vivo, luz fija en móvil y entrada de contacto.
- [x] Revisar cabeceras reales de caché para HTML y recursos versionados en Vercel. 18/12/2026 · [Auditoría](../scripts/audit-cache.mjs) superada: /, /en/ y /servicios/ responden 200 con max-age=0, must-revalidate; Layout.BKMNoSkp.css responde 200 con max-age=31536000, immutable. Desarrollo usa no-store.
- [ ] Comparar Lighthouse móvil y escritorio antes/después en condiciones equivalentes. Registrar LCP, CLS e INP de campo cuando haya datos suficientes.
  - 18/12/2026 · Lighthouse 13.9.0, Edge sin interfaz, categoría rendimiento, perfiles móvil predeterminado y escritorio, misma máquina y preview local de / tras compilar con Node 24.24.0. Base 870fb82: móvil 108.056 bytes, LCP 909 ms, CLS 0; escritorio 132.630 bytes, LCP 271 ms, CLS 0. Una muestra por perfil.
  - Retrato adaptable y menú inicializado antes del contenido: móvil 92.713 bytes, LCP 976 y 861 ms, CLS 0,0015 y 0; escritorio 116.581 bytes, LCP 235 ms, CLS 0. Rendimiento 100/100 antes y después. En pruebas intermedias el menú desplazaba la portada (CLS 0,094). Hay ahorro de bytes, no evidencia suficiente de mejora del LCP móvil. Pendientes datos de campo; estas mediciones no estiman INP.

## 6 · Idiomas y buscadores

- [x] Generar portafolio ES/EN estático con selector por enlaces. Probar acceso directo y sin JS; traducir experiencia, fechas, competencias, navegación, textos accesibles y metadatos. Mantener servicios en español. 17/12/2026 · HTML ES/EN, navegación sin JS, canonical y alternativos comprobados en preview.
- [x] Verificar idioma HTML, canonical propio, hreflang recíproco solo entre equivalentes, vista previa social con imagen y datos estructurados verificables de persona y servicios. 17/12/2026 · Edge: canonical, alternativos ES/EN, imagen social accesible y JSON-LD Person/Service en preview. No se comprobó la caché de plataformas externas.
- [x] Automatizar sitemap, revisar robots y crear página 404. Probar URL inexistente y estado HTTP en el alojamiento.
  - 18/12/2026 · [Regresión local](../tests/discovery.spec.ts) y Vercel: robots apunta a /sitemap-index.xml. Este índice y /sitemap.xml enlazan /sitemap-0.xml con las tres rutas canónicas (todos HTTP 200). /test-404-portfolio/ devuelve HTTP 404 personalizado con noindex y sin Analytics.
- [ ] Evaluar dominio propio, SEO local de Ourense y Search Console. Si se cambia el dominio, revisar redirecciones e indexación.
  - 18/12/2026 · [Auditoría repetible](../scripts/audit-seo.mjs): `npm run audit:seo` pasó en producción (6/6). Detectó en simulaciones una redirección, una canónica ausente, una directiva noindex y una URL incorrecta en el sitemap. No sustituye a Search Console.
  - 18/12/2026 · [Guía de SEO local y Search Console](../README.md#seo-local-y-search-console). Producción: seis respuestas HTTP 200 sin redirección. Las tres páginas mencionan Ourense en el título y declaran su propia URL canónica. Robots permite el rastreo y enlaza al índice; el sitemap contiene exactamente esas tres URL. Pendiente comprobar la propiedad, el informe de sitemaps y la indexación en Search Console.
  - 18/12/2026 · Títulos del perfil localizados con Ourense y cobertura de servicios en España según la descripción pública. Mantener el origen actual mientras no se elija dominio. Antes de enviar el índice a Search Console, verificar propiedad y que el despliegue sirva las tres rutas canónicas y el índice con HTTP 200.

## 7 · Perfil y proyectos

- [x] Validar campos no vacíos, imágenes y orden. Definir estado, visibilidad comercial y prioridad independiente si procede. Probar con un registro inválido. 17/12/2026 · Esquema con imágenes de Astro, seis casos inválidos y selección independiente por servicesOrder. No se asignan estados de desarrollo sin confirmar.
- [x] Presentar enlaces según disponibilidad, incluidos HelpDesk y QuizBoss. Confirmar si BonTrato tiene destino público; no crear enlaces ficticios. Revisar destinos externos. 17/12/2026 · Seis destinos públicos HTTP 200, incluido BonSell. Retirados dos enlaces 404 sin eliminar fichas.
- [x] Preparar casos de estudio con problema, contribución personal, arquitectura, solución y resultados acreditados. Revisar permisos de publicación y capturas.
  - 18/12/2026 · Cinco casos ES/EN en el portafolio: SysDental, Lisbeth Estética, AF21OPCION, EventoTech y BonTrato. Basados en el CV y las fichas existentes, con resultados funcionales sin métricas inventadas. [Formato de alta](../README.md#publicar-una-ficha-de-proyecto). Sin cambios en MisHoras. Verificados teclado y uso sin JavaScript a 375 y 1440 px. El propietario confirma permiso para mostrar las webs de SysDental, Lisbeth Estética y AF21OPCION. Revisión visual de las tres capturas a 640 px: no se observan fichas de pacientes ni credenciales. El propietario confirma que el permiso incluye las capturas y descripciones actuales de los tres clientes. SysDental: sustituida la imagen por un recorte de 1700 × 690 sin el identificador fiscal. Comprobada la variante WebP compartida por las tres páginas locales. No se modificaron versiones históricas ni despliegues.
- [x] Contrastar CV, fechas y experiencia. Diferenciar competencias principales y complementarias; incluir formación comprobada o ajustar el título de la sección. 18/12/2026 · [CV público](../public/CV_Eliasmal_Rodriguez_FullStack.pdf) contrastado con las cuatro experiencias destacadas. [Perfil ES/EN](../src/data/profile.ts): inicio independiente en julio de 2026, aportaciones concretas, tecnologías principales y formación de BIG School y 4Geeks Academy.

## 8 · Servicios y contacto

- [x] Sustituir el texto repetido de los seis sectores por ejemplos concretos. Separar ejemplos hipotéticos de trabajos realizados. 17/12/2026 · Seis ejemplos distintos en la página de servicios.
- [x] Diferenciar demos navegables de fichas informativas. Revisar preguntas frecuentes, contratación, mantenimiento y llamadas a la acción. Usar testimonios solo con autorización. 17/12/2026 · Enlaces diferenciados de web y código; FAQ de propuesta y mantenimiento verificadas con teclado.
- [x] Probar correo y WhatsApp en móvil y escritorio sin enviar mensajes. Comprobar acceso al perfil profesional desde servicios. 17/12/2026 · A 375 y 1440 px se comprobaron correo, número y texto de WhatsApp, y vuelta al perfil en tres motores sin enviar mensajes.

## 9 · Privacidad, seguridad y mantenimiento

- [x] Auditar dependencias y revisar alertas. 17/12/2026 · npm audit: 0 alertas tras npm ci, sin forzar correcciones automáticas.
- [x] Evaluar Dependabot o Renovate y seguimiento de rendimiento con Lighthouse CI. 18/12/2026 · [Mantenimiento](../README.md#mantenimiento-y-rendimiento): Dependabot cubre npm y Actions sin incorporar otro servicio. Configuración local, no activada ni verificada en GitHub. Se aplaza [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md#numberofruns) por la variación observada y el coste de repetir mediciones. Se mantienen las comparaciones de laboratorio para cambios visuales. El control de tamaño en validate detecta aumentos de HTML, CSS y JS; no sustituye las métricas de campo. npm audit sin vulnerabilidades. Compilación dentro de límites y prueba negativa con un byte de exceso en HTML y recursos.
- [x] Revisar cabeceras CSP, protección frente a marcos y política de referencias sin romper Astro ni Analytics. Evitar HTML dinámico para textos no confiables. 18/12/2026 · Edge en producción: frame-ancestors none, base-uri self, object-src none, DENY, strict-origin y nosniff en las tres páginas. Bloqueo de iframe verificado. El único set:html serializa JSON-LD y escapa el signo menor que.
- [ ] Desacoplar Analytics del marcado de privacidad. Comprobar en producción que no se transmiten consultas ni fragmentos. Evaluar clics de contacto agregados sin mensajes ni datos personales. 18/12/2026 · El script publicado omite navegadores automatizados. Al simular una visita normal modificando solo esa detección en memoria, las tres peticiones interceptadas antes del envío contenían la URL canónica sin los marcadores de consulta ni fragmento. No se verificó la recepción en Vercel. No se añadieron eventos de contacto.
  - 18/12/2026 · [Aviso y filtro separados](../README.md#privacidad-y-analítica). Nueve pruebas con compilación local de producción y solicitudes interceptadas en tres motores. Se descartan los eventos personalizados: contar clics no confirma consultas recibidas y no se ha definido una decisión que justifique recogerlos. Pendiente comprobar la nueva versión publicada en un navegador normal.
- [ ] Revisar datos públicos del CV, privacidad y aviso legal según la actividad antes de ampliar la recogida de datos.
  - 18/12/2026 · Gmail y WhatsApp confirmados. Validación local: 120/120 pruebas superadas. Avisos ES/EN: revisión individual al cerrar cada proceso de selección, separada del máximo de seis meses para consultas de servicios sin contrato. Siguen pendientes la identificación exigible, la ponderación y la revisión de condiciones y transferencias.
  - 18/12/2026 · Pie compacto, correo y enlace a la AEPD separados del texto. [Comprobaciones pendientes](../README.md#qué-falta-confirmar-antes-de-publicar-los-avisos): titular, proveedores y tratamiento de consultas según su finalidad.
  - 18/12/2026 · [Revisión y criterios](../README.md#privacidad-y-analítica). El PDF público coincidía byte a byte con la copia local. Una página, cuatro enlaces, sin adjuntos; contiene teléfono y correo. Revisar la propiedad de autor antes de la próxima exportación. Sin formularios propios en las páginas generadas; correo y WhatsApp son canales externos. El propietario confirma que el portafolio muestra capacidades y servicios busca clientes para encargos remunerados. El propietario confirma que se mantienen el teléfono en el CV público y WhatsApp en servicios. El propietario atiende personalmente las consultas para responder y preparar presupuestos. No usa IA para gestionarlas. Aceptado el criterio de seis meses como máximo desde el último intercambio para consultas de servicios sin contrato, sin borrado automático. Avisos ES/EN y acceso desde contacto verificados sin JavaScript a 375 y 1440 px en los tres motores. Pendiente revisar la base jurídica, proveedores, transferencias y datos identificativos del prestador antes de publicar. Sin cambios en el PDF ni nueva recogida de datos.
- [x] Evaluar skills y MCP. 18/12/2026 · Sin instalaciones nuevas. Para fichas e idiomas ya hay [guía](../README.md#publicar-una-ficha-de-proyecto) y esquema bilingüe. Para validación, SEO y diseño se reutilizan npm, Playwright y axe; una skill que repita los comandos duplicaría la guía. Reconsiderar una skill de alta si se incorporan proyectos por lotes. Git y los estados públicos de GitHub bastan para contrastar despliegues. Valorar un MCP de Vercel de solo lectura si se necesita consultar registros privados de forma recurrente; no se requieren permisos de escritura para diagnosticar.

## 10 · Propuesta futura: asistente de servicios (no aprobado para desarrollo)

Objetivo: demostrar cómo resolver dudas de un negocio y facilitar una conversación humana. La página debe seguir funcionando sin el asistente.

- [ ] Validar la idea con preguntas frecuentes y un ejemplo guiado: «Tengo una peluquería y gestiono citas por WhatsApp. ¿Qué podría automatizar?». Identificar qué aporta frente a una FAQ.
- [ ] Prototipar en servicios, en español y bajo demanda. Responder desde contenido público aprobado, enlazar ejemplos y ofrecer contacto. Si falta información, reconocerlo; no prometer precios, plazos ni disponibilidad.
- [ ] Antes de conectar un proveedor, decidir presupuesto, tratamiento de datos y retención. Mantener claves en servidor, limitar solicitudes y gasto, no guardar conversaciones por defecto ni ejecutar acciones externas.
- [ ] Probar preguntas reales, ambigüedades, peticiones ajenas, intentos de alterar instrucciones, caída del proveedor y uso con teclado. Verificar que siempre queda disponible el contacto directo.
- [ ] Comparar utilidad, consultas sin resolver, contactos iniciados y coste por conversación frente a la FAQ. Decidir si publicar, ajustar o descartar.
