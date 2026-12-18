# Portafolio de Eliasmal Rodríguez

Sitio estático con Astro y TypeScript. Las rutas `/` y `/en/` muestran capacidades, experiencia y proyectos a reclutadores. La página `/servicios/`, en español, busca captar clientes para trabajos remunerados.

## Entorno local

Usa **Node 24** y **npm 10.8.2 o superior**. Comprueba `node -v` y `npm -v` en la misma terminal que ejecutará Astro. Si ya usas nvm, selecciona Node 24 antes de instalar. El archivo [.nvmrc](.nvmrc) no cambia por sí solo la versión de Windows. Una instalación temporal de Node dentro de las dependencias desaparece con `npm ci`.

1. Ejecuta `npm ci` para instalar las versiones bloqueadas.
2. En Windows con Edge instalado, ejecuta `npx playwright install firefox webkit`. En Linux: `npx playwright install --with-deps chromium firefox webkit`. Repite tras actualizar Playwright.
3. Ejecuta `npm run dev` y abre la dirección indicada por Astro (normalmente http://localhost:4321). Detén el servidor con Ctrl+C al terminar.

## Verificación

- `npm run validate`: Astro Check, ESLint, Prettier, compilación, control de tamaño y pruebas de los tres motores.
- `npm run build` seguido de `npm run preview`: revisión manual del sitio generado. Detén la vista previa con Ctrl+C.
- `npm run test:e2e -- --project=firefox`: prueba específica sobre la última compilación. También se admiten chromium y webkit. Playwright inicia su propia vista previa en 127.0.0.1:4397 y la cierra al terminar. Si el puerto está ocupado, identifica al propietario antes de intervenir.

### Referencia visual reproducible

En una copia limpia del commit que quieras medir, sigue [Entorno local](#entorno-local) y ejecuta `npm run baseline`. No hace falta iniciar un servidor. El comando compila, comprueba los límites de tamaño y abre una preview local temporal. Usa Edge en Windows y Chromium en Linux.

Genera seis capturas completas y un `report.json` en `test-results/baseline/` para español, inglés y servicios a 375 × 812 y 1440 × 900, con DPR 1 y movimiento reducido. Carga todas las imágenes antes de capturar. Falla si hay imágenes que no se decodifican, errores de página o consola, desbordamiento horizontal o una respuesta distinta de HTTP 200.

Guarda los resultados fuera de `test-results` antes de repetir la medición o ejecutar Playwright, que puede limpiar ese directorio. Compara con el mismo navegador y sistema. Las capturas son para revisión visual: no hay comparación automática de píxeles ni medición de velocidad real.

## Mantenimiento y rendimiento

Las [animaciones](src/scripts/motion.ts) se añaden sobre contenido visible. Cada sección entra una vez al aparecer en pantalla, salvo si recibe el foco o es el destino de un enlace. La luz sigue al puntero solo dentro de la portada, con ratón o puntero preciso y más de 800 px de ancho. Con movimiento reducido ambos efectos se desactivan. Usa `npm run audit:focus -- --motion` para medir el foco con el cursor encima tras la transición; sin esa opción se mide con movimiento reducido.

Para comprobar el foco, ejecuta `npm run audit:focus` con Node 24. La [auditoría de contraste](scripts/audit-focus.mjs) compila y abre una preview temporal. Imprime el contraste mínimo de cada botón de portada y enlace de la lista de contacto, en orden de aparición. Compara el centro de cada lado del contorno con el fondo interior y exterior a 375 y 1440 px. Falla por debajo de 3:1. Si cambia el grosor (3 px) o la separación (4 px), ajusta los puntos de muestreo. No cubre esquinas, todos los controles ni la lectura con tecnologías de asistencia.

Cuando la [configuración de Dependabot](.github/dependabot.yml) llegue a la rama predeterminada, se solicitarán revisiones semanales de npm y GitHub Actions contra `develop`. Máximo de tres PR de versiones de npm y una de Actions a la vez. Se agrupan parches y versiones menores de herramientas de desarrollo. No hay integración automática. Los avisos y las actualizaciones de seguridad de la rama predeterminada se gestionan aparte en GitHub. [Referencia de configuración](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#target-branch).

En cada PR revisa el cambio de versiones, el archivo de bloqueo y los overrides. Ejecuta `npm ci`, `npm audit` y `npm run validate` con Node 24. Si cambia Playwright, instala de nuevo los navegadores. No retires los ajustes de Astro sin repetir la comprobación de tipos.

Tras compilar, `npm run check:size` compara los bytes sin comprimir con los [límites](scripts/check-size.mjs): 32 KiB por portada, 26 KiB para servicios, 6 KiB para la 404 y 16 KiB en total para CSS y JavaScript externos generados. El código incrustado cuenta dentro del HTML. No mide imágenes, recursos de terceros ni tiempos de carga. Ante un fallo, revisa qué creció y justifica cualquier cambio del límite en la PR. No edites la salida generada.

## Publicar una ficha de proyecto

El campo `order` ordena las fichas del portafolio. Añade `servicesOrder` solo cuando el proyecto también deba aparecer en servicios: se muestran los cinco valores más bajos, con desempate por orden del portafolio e identificador. Ambos campos usan enteros positivos.

Usa `url` para la web y `github` para un repositorio público de código. Comprueba los enlaces sin iniciar sesión; si no hay acceso público, omite ese campo. La ficha se conserva. No confundas el nombre visible con el del repositorio: BonTrato enlaza a BonSell.

Para añadir un caso de estudio, sigue el ejemplo de [EventoTech](src/content/projects/eventotech.md). El bloque opcional `caseStudy` exige `es` y `en`, cada uno con `challenge`, `contribution`, `architecture` y `outcome`. Distingue lo que hiciste de lo que hace el producto. Si no hay métricas verificadas, describe un resultado funcional. No incluyas información interna ni capturas sin permiso. Los casos se muestran en el portafolio, no en servicios.

### Permisos para casos de clientes

Antes de ampliar una ficha, distingue el permiso para enlazar la web del permiso para reproducir capturas y describir el trabajo. Anota el alcance confirmado en el seguimiento, sin subir conversaciones, contratos ni datos de terceros. Conserva la evidencia original en privado. Si cambia el material, comprueba que siga cubierto.

Revisa el archivo original y las variantes servidas, no solo el recorte visible en la tarjeta. Evita identificadores fiscales, datos de usuarios, credenciales y contenido de sesiones privadas. Si un dato sobra, usa una captura limpia: ocultarlo con CSS no lo elimina del archivo descargable.

## Privacidad y analítica

### Antes de publicar o sustituir el CV

El PDF es público. Por decisión del propietario, se mantiene el teléfono en el CV y en el enlace de WhatsApp de servicios. Comprueba el texto visible, los destinos de los enlaces, las propiedades del documento (autor y creador), los comentarios y los adjuntos. Exporta una copia para la web y conserva el original fuera del repositorio. Revisa la copia final, no solo el documento de origen. Si se retira un dato, revisa también los enlaces de contacto, los archivos y los despliegues anteriores: sustituir un PDF no elimina copias ya descargadas.

### Contacto y actividad profesional

El sitio ofrece enlaces de correo y, en servicios, WhatsApp si está configurado. No hay un formulario propio. Abrir WhatsApp dirige al visitante a un tercero con un texto inicial; no equivale a enviar el mensaje. Los [avisos ES/EN](src/components/PrivacyNotice.astro) explican el contacto y la analítica. Antes de publicar, completar los datos identificativos exigibles, revisar la ponderación del interés legítimo para consultas generales y verificar las condiciones de los proveedores, incluidas las transferencias internacionales. No introducir datos fiscales o de domicilio sin autorización.

- **Actividad económica:** la página de servicios tiene una finalidad comercial. Para valorar las obligaciones del sitio en España, revisar el [artículo 10 y el anexo de la LSSI](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a10). No es necesario que se cobre en la propia web para que pueda aplicar. Determinar quién presta el servicio y qué identificación, domicilio profesional, contacto, identificación fiscal y datos adicionales corresponden. No incorporar datos personales nuevos sin aprobación.
- **Consultas profesionales:** el propietario responde personalmente por correo y WhatsApp y prepara presupuestos, sin reutilizar las consultas para publicidad. Para solicitudes de presupuesto de la propia persona interesada, valorar las medidas precontractuales solicitadas por ella (art. 6.1.b del RGPD). No extender automáticamente esa base a otros casos. Concretar destinatarios, proveedores y posibles transferencias internacionales. Explicar cómo ejercer derechos y reclamar ante la autoridad de control. Véanse los [artículos 5, 6 y 13 del RGPD](https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807) y la [información por capas del artículo 11 de la LOPDGDD](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a11). Facilitar la información junto al contacto y enlazar el detalle, también en inglés donde corresponda.
- **Conservación acordada, gestión manual:** para consultas de servicios sin contrato, revisar mensualmente correo y WhatsApp y retirar de uso los mensajes y adjuntos cuando dejen de ser necesarios, como máximo a los seis meses del último intercambio sustantivo. No es un plazo legal fijo. Separar los expedientes contratados y la documentación necesaria por obligaciones legales o reclamaciones. Aplicar el [bloqueo del artículo 32 de la LOPDGDD](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a32) cuando corresponda. No anunciar borrado automático: el sitio no controla los buzones ni las copias de seguridad.
- **IA futura:** limitada a asistir en la comunicación, no a reutilizar mensajes para publicidad ni entrenamiento. No habilitada. Antes de usar datos reales, revisar minimización, condiciones del proveedor, conservación, transferencias y aviso a los interesados.
- **Cambios de alcance:** antes de añadir formularios, seguimiento de clics o un asistente, revisar qué datos saldrían del navegador, su finalidad y los proveedores. No usar mensajes reales de clientes en pruebas.

### Qué falta confirmar antes de publicar los avisos

1. **Titular:** El portafolio se presenta a título personal. Verificar que la identificación pública coincida con el nombre completo o razón social de quien contrata. Si resulta aplicable el artículo 10 de la LSSI, completar NIF y domicilio o dirección del establecimiento que corresponda. La ciudad por sí sola no identifica el domicilio. Añadir datos registrales, autorizaciones o información profesional solo cuando procedan. No guardar datos fiscales ni direcciones privadas en este documento.
2. **Proveedores:** Gmail y WhatsApp confirmados. Revisar para las modalidades de cuenta utilizadas y para Vercel las condiciones reales de tratamiento y las posibles transferencias fuera del EEE. Si se producen, explicar el mecanismo aplicable y cómo consultar sus garantías.
3. **Práctica real:** documentar la ponderación del interés legítimo para las consultas generales y la analítica si se invoca esa base. Distinguir las solicitudes de presupuesto de los contactos de selección. Al finalizar cada proceso de selección, revisar individualmente los mensajes y eliminar los que ya no sean necesarios para el seguimiento o por obligación legal. No aplicar el plazo de servicios.

### SEO local y Search Console

Después de publicar, ejecuta `npm run audit:seo` con Node 24. La [auditoría](scripts/audit-seo.mjs) consulta el dominio configurado en Astro sin seguir redirecciones. Comprueba las tres rutas, sus canónicas, títulos, directivas de indexación, robots y los dos XML. Si cambia el catálogo de rutas o la política de rastreo, revisa las expectativas del script. Es una comprobación manual de producción, independiente de `validate`; no envía datos a Search Console ni demuestra que Google haya indexado las páginas.

Mantener por ahora el dominio de Vercel. No hace falta esperar a comprar un dominio para medir búsquedas. Si se elige uno propio, priorizar un nombre corto que sirva tanto para el perfil como para servicios y comparar el coste de renovación, no solo el primer año.

1. En [Search Console](https://support.google.com/webmasters/answer/34592?hl=es), seleccionar o crear la propiedad de **prefijo de URL** `https://portafolio-rouge-nine-49.vercel.app/`. Verificar la propiedad con una cuenta del titular. No usar una URL de preview.
2. Comprobar que [robots.txt](https://portafolio-rouge-nine-49.vercel.app/robots.txt) anuncia el [índice de sitemaps](https://portafolio-rouge-nine-49.vercel.app/sitemap-index.xml). Si no figura ya en el informe Sitemaps, [enviar el índice](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=es) y revisar su estado.
3. [Inspeccionar las URL](https://support.google.com/webmasters/answer/9012289?hl=es) de `/`, `/en/` y `/servicios/`. Comparar la canónica declarada con la elegida por Google cuando esté disponible. Si no está indexada, anotar el motivo y probar la URL publicada antes de hacer cambios.
4. En Rendimiento, filtrar por página. Para servicios, revisar consultas como «desarrollo web Ourense» o «reservas online Ourense»; para el perfil, búsquedas por nombre o especialidad. Comparar impresiones y clics en periodos equivalentes cuando haya datos. No confundir clics con solicitudes de presupuesto.

Si cambia el dominio, actualizar el origen en [Astro](astro.config.mjs) y verificar el índice generado desde ese origen en [robots.txt.ts](src/pages/robots.txt.ts). Comprobar redirecciones permanentes de cada ruta a su equivalente, canónicas, idiomas y sitemap. Verificar la nueva propiedad y vigilar la indexación de ambos orígenes.

### Verificar Analytics

El aviso de privacidad se muestra en el idioma de la página y funciona sin JavaScript. No activa la medición. Solo una compilación con `VERCEL_ENV=production` habilita Analytics en las tres rutas públicas. La página 404 queda fuera. El [filtro](src/data/analytics.ts) solo admite visitas del mismo origen a rutas conocidas, sin consulta ni fragmento. No se registran eventos personalizados de contacto.

Para comprobar la configuración de producción sin desplegar, ejecuta en PowerShell desde una terminal de desarrollo con Node 24:

```powershell
$previous = $env:VERCEL_ENV
try {
  $env:VERCEL_ENV = 'production'
  npm.cmd run build
  if ($LASTEXITCODE -ne 0) { throw 'Falló la compilación' }
  npm.cmd run test:e2e -- privacy.spec
  if ($LASTEXITCODE -ne 0) { throw 'Fallaron las pruebas de privacidad' }
} finally {
  $env:VERCEL_ENV = $previous
  npm.cmd run build
}
```

Las [pruebas](tests/privacy.spec.ts) interceptan las solicitudes de Analytics. El último build restaura la configuración anterior. Para revisar una publicación real, inspecciona la petición de visita en la pestaña Red con una URL de prueba sin datos personales. No copies identificadores ni cabeceras privadas al seguimiento.

## Caché del despliegue

Ejecuta `npm run audit:cache` para consultar el sitio configurado en Astro o `npm run audit:cache -- https://tu-preview.vercel.app` para una preview pública. No despliega ni forma parte de CI. Requiere HTTP 200 en las tres rutas, HTML revalidable y CSS de Astro con caché inmutable de un año. Una redirección, una ruta ausente o una política distinta producen una salida de error. El servidor de desarrollo desactiva la caché y la preview local no reproduce las cabeceras de Vercel.

## Organización y entrega

- [Páginas](src/pages/) → [componentes](src/components/) y [layout](src/layouts/Layout.astro). Los datos compartidos están en [src/data](src/data/).
- [Proyectos](src/content/projects/): edita los Markdown según el [esquema](src/content.config.ts). Usa imágenes de [src/assets/projects](src/assets/projects/) relativas al Markdown.
- El [flujo de PR](.github/workflows/validate.yml) ejecuta la validación en Linux con Node 24. No publica. La integración de [Vercel](vercel.json) compila por separado con `npm run build` y sirve `dist`.

### De la rama de trabajo a producción

1. **Preparar.** Comprueba `git status --short --branch` y `git fetch origin`. Parte de `develop` actualizado, sin descartar trabajo local. Revisa `git log --oneline origin/develop..HEAD` y `git diff --stat origin/develop...HEAD`: una rama basada en otra puede incluir varias entregas. Ejecuta `npm run validate` y actualiza el [seguimiento](docs/ROADMAP.md).
2. **Revisar.** Compara la rama con `develop`. En la PR comprueba que la validación y la preview corresponden al último commit. Una preview accesible no implica que las pruebas hayan pasado. Si falla una comprobación, revisa el primer paso fallido, reprodúcelo en local y corrígelo antes de integrar.
3. **Probar la preview.** Abre la URL asociada a ese commit, no el dominio público. A 375 y 1440 px prueba menú con teclado, cambio ES/EN, descarga del CV, proyectos y contacto sin enviar mensajes. Comprueba que MisHoras no enlace código. Las URL canónicas apuntan al dominio público y Analytics no se activa en preview. Si la preview requiere acceso, usa una sesión autorizada, sin desactivar su protección.
4. **Publicar solo con autorización.** Revisa la diferencia de `develop` a `main` y la rama de producción en Vercel. El 18/12/2026 se observó `develop` → Preview y `main` → Production en los [despliegues de GitHub](https://api.github.com/repos/Eliasmalx/Portafolio/deployments); no es garantía de la configuración futura. Anota el SHA y la URL del último despliegue sano antes de integrar. Tras la integración, compara el SHA de `git ls-remote origin refs/heads/main` con el del despliegue de producción, no con el de la rama previa al merge.
5. **Confirmar en el dominio público.** Repite los recorridos y ejecuta `npm run audit:cache`. Verifica que `/robots.txt` anuncie `/sitemap-index.xml`, que el mapa incluya las tres rutas públicas y que una URL inexistente devuelva HTTP 404 personalizado. Registra fecha, SHA, entorno y resultado. No confundas una compilación correcta con una versión ya visible.

### Recuperación ante fallos

- **Solo falla la preview o la compilación:** primero comprueba qué versión sigue atendiendo el dominio. Si producción está sana, corrige la rama; no reviertas el sitio.
- **Producción afectada:** registra el síntoma, la URL sin datos personales y los SHA afectado y sano. Con autorización, usa [Instant Rollback de Vercel](https://vercel.com/docs/instant-rollback) hacia un despliegue de producción anterior que siga disponible y sea elegible. No elijas una preview por antigüedad. Comprueba el dominio y reproduce el recorrido que fallaba.
- **Corregir Git:** el rollback no modifica el repositorio. Prepara una rama desde `origin/main` con la corrección o una reversión del cambio problemático. Para un commit ordinario usa `git revert <sha>`; en un merge revisa los padres antes de elegir la línea principal. No reescribas el historial. Valida la corrección y llévala también a `develop`. Si no hay rollback disponible, usa esta vía para preparar la entrega correctiva.
- **Reanudar:** tras un rollback, Vercel puede dejar pausada la asignación automática del dominio. Con autorización, promociona el despliegue corregido y verificado, confirma que se restableció la asignación y repite las comprobaciones públicas.

Consulta la [guía de trabajo](AGENTS.md) y el [seguimiento](docs/ROADMAP.md).
