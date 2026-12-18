# Portafolio de Eliasmal Rodríguez

Sitio estático con Astro y TypeScript. Las rutas `/` y `/en/` comparten el perfil profesional; `/servicios/` se dirige a negocios en español.

## Entorno local

Usa **Node 24** y **npm 10.8.2 o superior**. Comprueba `node -v` y `npm -v` en la misma terminal que ejecutará Astro. Si ya usas nvm, selecciona Node 24 antes de instalar. El archivo [.nvmrc](.nvmrc) no cambia por sí solo la versión de Windows. Una instalación temporal de Node dentro de las dependencias desaparece con `npm ci`.

1. Ejecuta `npm ci` para instalar las versiones bloqueadas.
2. En Windows con Edge instalado, ejecuta `npx playwright install firefox webkit`. En Linux: `npx playwright install --with-deps chromium firefox webkit`. Repite tras actualizar Playwright.
3. Ejecuta `npm run dev` y abre la dirección indicada por Astro (normalmente http://localhost:4321). Detén el servidor con Ctrl+C al terminar.

## Verificación

- `npm run validate`: Astro Check, ESLint, Prettier, compilación, control de tamaño y pruebas de los tres motores.
- `npm run build` seguido de `npm run preview`: revisión manual del sitio generado. Detén la vista previa con Ctrl+C.
- `npm run test:e2e -- --project=firefox`: prueba específica sobre la última compilación. También se admiten chromium y webkit. Playwright inicia su propia vista previa en 127.0.0.1:4397 y la cierra al terminar. Si el puerto está ocupado, identifica al propietario antes de intervenir.

## Mantenimiento y rendimiento

Cuando la [configuración de Dependabot](.github/dependabot.yml) llegue a la rama predeterminada, se solicitarán revisiones semanales de npm y GitHub Actions contra `develop`. Máximo de tres PR de versiones de npm y una de Actions a la vez. Se agrupan parches y versiones menores de herramientas de desarrollo. No hay integración automática. Los avisos y las actualizaciones de seguridad de la rama predeterminada se gestionan aparte en GitHub. [Referencia de configuración](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#target-branch).

En cada PR revisa el cambio de versiones, el archivo de bloqueo y los overrides. Ejecuta `npm ci`, `npm audit` y `npm run validate` con Node 24. Si cambia Playwright, instala de nuevo los navegadores. No retires los ajustes de Astro sin repetir la comprobación de tipos.

Tras compilar, `npm run check:size` compara los bytes sin comprimir con los [límites](scripts/check-size.mjs): 32 KiB por portada, 26 KiB para servicios, 6 KiB para la 404 y 16 KiB en total para CSS y JavaScript externos generados. El código incrustado cuenta dentro del HTML. No mide imágenes, recursos de terceros ni tiempos de carga. Ante un fallo, revisa qué creció y justifica cualquier cambio del límite en la PR. No edites la salida generada.

## Publicar una ficha de proyecto

El campo `order` ordena las fichas del portafolio. Añade `servicesOrder` solo cuando el proyecto también deba aparecer en servicios: se muestran los cinco valores más bajos, con desempate por orden del portafolio e identificador. Ambos campos usan enteros positivos.

Usa `url` para la web y `github` para un repositorio público de código. Comprueba los enlaces sin iniciar sesión; si no hay acceso público, omite ese campo. La ficha se conserva. No confundas el nombre visible con el del repositorio: BonTrato enlaza a BonSell.

Para añadir un caso de estudio, sigue el ejemplo de [EventoTech](src/content/projects/eventotech.md). El bloque opcional `caseStudy` exige `es` y `en`, cada uno con `challenge`, `contribution`, `architecture` y `outcome`. Distingue lo que hiciste de lo que hace el producto. Si no hay métricas verificadas, describe un resultado funcional. No incluyas información interna ni capturas sin permiso. Los casos se muestran en el portafolio, no en servicios.

## Caché del despliegue

Ejecuta `npm run audit:cache` para consultar el sitio configurado en Astro o `npm run audit:cache -- https://tu-preview.vercel.app` para una preview pública. No despliega ni forma parte de CI. Requiere HTTP 200 en las tres rutas, HTML revalidable y CSS de Astro con caché inmutable de un año. Una redirección, una ruta ausente o una política distinta producen una salida de error. El servidor de desarrollo desactiva la caché y la preview local no reproduce las cabeceras de Vercel.

## Organización y entrega

- [Páginas](src/pages/) → [componentes](src/components/) y [layout](src/layouts/Layout.astro). Los datos compartidos están en [src/data](src/data/).
- [Proyectos](src/content/projects/): edita los Markdown según el [esquema](src/content.config.ts). Usa imágenes de [src/assets/projects](src/assets/projects/) relativas al Markdown.
- Parte de `develop`, trabaja en una rama acotada y revisa el diff y las pruebas antes de integrar. El [flujo de PR](.github/workflows/validate.yml) valida; no despliega.
- [Vercel](vercel.json) compila con `npm run build` y sirve `dist`. Comprueba en el panel la rama de producción y la URL de preview antes de publicar; no se deducen de la rama predeterminada de Git. Si falla una entrega, identifica el último despliegue verificado y, con autorización, restaura esa versión y prepara una reversión en Git sin reescribir el historial.

Consulta la [guía de trabajo](AGENTS.md) y el [seguimiento](docs/ROADMAP.md).
