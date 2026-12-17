# Portafolio · Seguimiento de mejoras

Base: auditoría de 17/12/2026 sobre `4e469e0`, revisada tras `4e1c7d8`. [Decisiones y forma de trabajo](../AGENTS.md).

**Cómo mantenerlo:** cambia `[ ]` por `[x]` cuando se cumpla el criterio de la línea. Añade al final fecha y evidencia (prueba, resultado o commit). Si falta algo, conserva la casilla abierta y anota el bloqueo. Reabre la tarea si reaparece el fallo. Las propuestas opcionales no bloquean la entrega.

## Última validación · 17/12/2026

- Rama local de estabilización: npm run validate superado con Node 22.18.0 y npm 10.9.3. Astro Check sin diagnósticos; formato, build, 11 pruebas en Edge y barrido axe parcial correctos. No demuestra conformidad WCAG completa.
- Objetivo de CI: Node 24 por requisitos de sitemap y undici superiores al Node local. Flujo de PR creado, pendiente de ejecución remota. Falta ESLint.
- Atención prioritaria: npm audit informa de 11 alertas (1 crítica, 5 altas, 4 moderadas y 1 baja). Evaluar exposición de Astro 6 y migración mayor en rama separada; no aplicar fix --force a ciegas.
- Sitemap automático, robots y 404 generados. Verificar alojamiento, analítica y cabeceras antes de cerrar las tareas de producción.

## 0 · Decisiones y diagnóstico

- [x] Acordar públicos, identidad, idiomas, metodología y autonomía. 17/12/2026 · Respuestas 1C, 2B, 3B, 4B y 5B.
- [x] Registrar reglas y seguimiento. 17/12/2026 · Guía raíz y este documento.
- [x] Reproducir el fallo del idioma. 17/12/2026 · Simulación aislada: lectura bloqueada, escritura fallida o idioma «fr» impiden iniciar el observador; «es» funciona. No equivale a una prueba en navegador.
- [ ] Establecer referencia reproducible: instalación limpia, versiones de Node/npm, build nuevo y previsualización de ambas páginas. Registrar errores previos, capturas y mediciones iniciales.

## 1 · Estabilización prioritaria

- [x] **P0.** Evitar contenido invisible. En navegador probar JS desactivado, lectura y escritura bloqueadas, idioma inválido y ausencia de IntersectionObserver. En todos los casos se leen portada, proyectos y contacto. 17/12/2026 · Playwright: cinco condiciones adversas superadas.
- [x] **P1.** Restituir navegación móvil en ambas páginas. Probar a 375, 800 y 801 px: se llega a secciones, servicios, CV, contacto y vuelta al inicio. Si hay menú desplegable, verificar Escape, foco y estado anunciado. 17/12/2026 · Edge: navegación, Escape, foco, CV y contacto verificados entre 320 y 1440 px.
- [x] **P1.** Ordenar antes de elegir las cinco demostraciones. Verificar con los datos actuales que SysDental aparece primero por prioridad y que alterar el orden de entrada no cambia la selección. 17/12/2026 · SysDental primero en preview; prueba con entradas invertidas.
- [x] Cubrir los tres recorridos anteriores con pruebas de regresión automatizadas. 17/12/2026 · 11 pruebas locales superadas con npm run validate.

## 2 · Migración y configuración

- [x] Retirar el HTML anterior y ocho capturas duplicadas de la raíz. 17/12/2026 · Commit `4e1c7d8`; se conservan los recursos públicos.
- [ ] Comparar la versión histórica con Astro para detectar funciones útiles perdidas. Comprobar imágenes, PDF, anclas y rutas en una compilación nueva.
- [ ] Declarar versiones compatibles de Node y npm, revisar la justificación del override de Vite y comprobar instalación reproducible.
- [ ] Centralizar perfil, disponibilidad, experiencia, redes, CV y contacto. Comprobar ambas páginas con WhatsApp configurado y sin él.
- [ ] Unificar el origen del sitio. Verificar que cambiarlo en un punto actualiza canonical, Open Graph, sitemap y robots.

## 3 · Código, pruebas e integración

- [ ] Separar cabecera, pie y tarjetas reutilizadas; extraer datos, traducciones y comportamiento de las páginas. Comparar antes y después sin rediseñar.
- [x] Organizar CSS compartido y específico; aplicar formato legible a Astro, TypeScript y estilos. 17/12/2026 · Estilos de navegación encapsulados y formato validado con Prettier.
- [ ] Configurar Astro Check, ESLint y Prettier para Astro. Documentar comandos reales y comprobar que detectan errores.
- [ ] Configurar Playwright y axe-core. Definir una validación conjunta de tipos, formato, lint, build y pruebas.
- [ ] Documentar instalación, arquitectura, ramas, revisión, previews, despliegue y recuperación. Verificar qué rama publica Vercel antes de configurar CI/CD.
- [ ] Ejecutar las comprobaciones en GitHub Actions para PR y verificar que un fallo se comunica sin publicar producción.

## 4 · Accesibilidad y diseño adaptable

- [ ] Revisar ambas páginas a 320, 375, 768, 800, 801, 1024 y 1440 px, con zoom y textos largos. Sin recortes, desplazamiento lateral ni botones flotantes tapando contenido.
- [ ] Añadir salto al contenido y revisar teclado, orden y visibilidad del foco, contraste, encabezados, etiquetas, alternativas de imágenes y lector de pantalla. Documentar revisión manual y automática frente a WCAG 2.2 AA.
- [ ] Respetar movimiento reducido en ambas páginas, incluido desplazamiento suave y efectos del puntero. Verificar en Chromium, Firefox y WebKit.

## 5 · Rendimiento

- [ ] Generar capturas adaptables con dimensiones y formatos optimizados. Comparar bytes transferidos y legibilidad; los 5,69 MB originales son inventario, no descarga inicial.
- [ ] Limitar el efecto del puntero a su contenedor, corregir coordenadas y detener observadores innecesarios. Comprobar al desplazar la página.
- [ ] Revisar cabeceras reales de caché para HTML y recursos versionados en Vercel. Distinguir desarrollo de producción.
- [ ] Comparar Lighthouse móvil y escritorio antes/después en condiciones equivalentes. Registrar LCP, CLS e INP de campo cuando haya datos suficientes.

## 6 · Idiomas y buscadores

- [x] Generar portafolio ES/EN estático con selector por enlaces. Probar acceso directo y sin JS; traducir experiencia, fechas, competencias, navegación, textos accesibles y metadatos. Mantener servicios en español. 17/12/2026 · HTML ES/EN, navegación sin JS, canonical y alternativos comprobados en preview.
- [ ] Verificar idioma HTML, canonical propio, hreflang recíproco solo entre equivalentes, vista previa social con imagen y datos estructurados verificables de persona y servicios.
- [ ] Automatizar sitemap, revisar robots y crear página 404. Probar URL inexistente y estado HTTP en el alojamiento.
- [ ] Evaluar dominio propio, SEO local de Ourense y Search Console. Si se cambia el dominio, revisar redirecciones e indexación.

## 7 · Perfil y proyectos

- [ ] Validar campos no vacíos, imágenes y orden. Definir estado, visibilidad comercial y prioridad independiente si procede. Probar con un registro inválido.
- [ ] Presentar enlaces según disponibilidad, incluidos HelpDesk y QuizBoss. Confirmar si BonTrato tiene destino público; no crear enlaces ficticios. Revisar destinos externos.
- [ ] Preparar casos de estudio con problema, contribución personal, arquitectura, solución y resultados acreditados. Revisar permisos de publicación y capturas.
- [ ] Contrastar CV, fechas y experiencia. Diferenciar competencias principales y complementarias; incluir formación comprobada o ajustar el título de la sección.

## 8 · Servicios y contacto

- [x] Sustituir el texto repetido de los seis sectores por ejemplos concretos. Separar ejemplos hipotéticos de trabajos realizados. 17/12/2026 · Seis ejemplos distintos en la página de servicios.
- [ ] Diferenciar demos navegables de fichas informativas. Revisar preguntas frecuentes, contratación, mantenimiento y llamadas a la acción. Usar testimonios solo con autorización.
- [ ] Probar correo y WhatsApp en móvil y escritorio sin enviar mensajes. Comprobar acceso al perfil profesional desde servicios.

## 9 · Privacidad, seguridad y mantenimiento

- [ ] Auditar dependencias y revisar alertas; evaluar Dependabot o Renovate y seguimiento de rendimiento con Lighthouse CI.
- [ ] Revisar cabeceras CSP, protección frente a marcos y política de referencias sin romper Astro ni Analytics. Evitar HTML dinámico para textos no confiables.
- [ ] Desacoplar Analytics del marcado de privacidad. Comprobar en producción que no se transmiten consultas ni fragmentos. Evaluar clics de contacto agregados sin mensajes ni datos personales.
- [ ] Revisar datos públicos del CV, privacidad y aviso legal según la actividad antes de ampliar la recogida de datos.
- [ ] Evaluar skills para alta de proyectos, validación, auditoría, SEO, idiomas y diseño solo si hay tareas repetidas. Evaluar MCP de GitHub, Vercel, documentación o navegador ante una carencia concreta.

## 10 · Propuesta futura: asistente de servicios (no aprobado para desarrollo)

Objetivo: demostrar cómo resolver dudas de un negocio y facilitar una conversación humana. La página debe seguir funcionando sin el asistente.

- [ ] Validar la idea con preguntas frecuentes y un ejemplo guiado: «Tengo una peluquería y gestiono citas por WhatsApp. ¿Qué podría automatizar?». Identificar qué aporta frente a una FAQ.
- [ ] Prototipar en servicios, en español y bajo demanda. Responder desde contenido público aprobado, enlazar ejemplos y ofrecer contacto. Si falta información, reconocerlo; no prometer precios, plazos ni disponibilidad.
- [ ] Antes de conectar un proveedor, decidir presupuesto, tratamiento de datos y retención. Mantener claves en servidor, limitar solicitudes y gasto, no guardar conversaciones por defecto ni ejecutar acciones externas.
- [ ] Probar preguntas reales, ambigüedades, peticiones ajenas, intentos de alterar instrucciones, caída del proveedor y uso con teclado. Verificar que siempre queda disponible el contacto directo.
- [ ] Comparar utilidad, consultas sin resolver, contactos iniciados y coste por conversación frente a la FAQ. Decidir si publicar, ajustar o descartar.
