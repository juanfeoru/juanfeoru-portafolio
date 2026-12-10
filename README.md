# Portafolio de Juanfeoru

Portafolio personal construido con [Astro](https://astro.build/) y Tailwind CSS. Reúne una página de inicio, un listado de proyectos con fichas individuales y una página «Sobre mí», todo en español y con un sistema de ocho paletas de colores.

## Características

- Sitio estático generado con Astro, sin framework de cliente.
- Proyectos gestionados con Content Collections y archivos Markdown.
- Esquema estricto para el contenido: portada, descripción, fecha, tecnologías, enlaces, galería y más.
- Ocho paletas de colores definidas con variables CSS y persistencia en `localStorage`.
- Tema inicial «petal», aplicado antes del primer pintado para evitar parpadeos (FOUC).
- Selector de paletas accesible: etiquetas neutras, navegación con teclado y estado anunciado.
- Menú de navegación móvil accesible con cierre por `Escape`, clic exterior y cambio de foco.
- Barra de desplazamiento personalizada que sigue los colores de la paleta activa.
- Diseño responsive, tipografía legible y respeto por `prefers-reduced-motion`.
- SEO completo: metadatos, Open Graph, canonical, `robots.txt` y sitemap.
- Página 404 personalizada y configuración lista para Vercel.

## Requisitos

- Node.js 20.3 o superior (el proyecto se ha probado con Node 24).
- pnpm 12 o superior.

## Instalación

```bash
pnpm install --frozen-lockfile
```

## Scripts

| Comando        | Descripción                                      |
| -------------- | ------------------------------------------------ |
| `pnpm dev`     | Inicia el servidor de desarrollo en el puerto 4321 |
| `pnpm check`   | Valida tipos y contenido con `astro check`        |
| `pnpm build`   | Ejecuta las comprobaciones y genera `dist/`       |
| `pnpm preview` | Sirve localmente el resultado de producción       |

## Estructura del proyecto

```text
.
├── public/                  # Archivos estáticos (favicon, imagen OG, fondos)
├── src/
│   ├── assets/images/       # Imágenes procesadas por Astro
│   ├── components/          # Navegación, pie, selector de temas, tarjetas...
│   ├── config/
│   │   ├── content.ts       # Datos personales y textos del sitio
│   │   └── themes.ts        # Paletas, variables CSS y persistencia
│   ├── content/projects/    # Fichas de proyectos en Markdown
│   ├── layouts/             # Plantilla base con SEO y estructura
│   ├── pages/               # Inicio, proyectos, sobre mí, 404 y robots.txt
│   ├── styles/global.css    # Estilos globales, accesibilidad y scrollbar
│   └── utils/projects.ts    # Consultas y utilidades de proyectos
├── astro.config.mjs
├── tailwind.config.js
├── vercel.json
└── package.json
```

## Personalización

### Datos personales y textos

Edita `src/config/content.ts` para cambiar:

- La URL pública del sitio (`url`), usada en canonical, sitemap, `robots.txt` y Open Graph.
- El nombre, título, descripción, correo y enlace de GitHub.
- Los textos de inicio, «Sobre mí», proyectos, 404 y pie de página.
- Las habilidades y tecnologías que aparecen en la página personal.

### Proyectos

Cada proyecto es un archivo Markdown dentro de `src/content/projects/`. El nombre del archivo define su URL: `mi-proyecto.md` se publica en `/projects/mi-proyecto/`.

Campos disponibles:

| Campo          | Obligatorio | Descripción                                                        |
| -------------- | ----------- | ------------------------------------------------------------------ |
| `title`        | Sí          | Título del proyecto                                                |
| `description`  | Sí          | Descripción breve usada en la tarjeta y en los metadatos           |
| `cover`        | Sí          | Imagen de portada (ruta relativa dentro de `src/assets/images/`)   |
| `coverAlt`     | Sí          | Texto alternativo de la portada                                    |
| `published`    | No          | `true` por defecto; usa `false` para ocultar el proyecto           |
| `order`        | No          | Orden manual; los números menores aparecen primero                 |
| `date`         | No          | Fecha del proyecto (`AAAA-MM-DD`)                                  |
| `technologies` | No          | Lista de tecnologías                                               |
| `role`         | No          | Rol desempeñado                                                    |
| `demo`         | No          | URL de la demo                                                     |
| `github`       | No          | URL del repositorio                                                |
| `objective`    | No          | Texto de la sección «Objetivo»                                     |
| `process`      | No          | Texto de la sección «Proceso»                                      |
| `result`       | No          | Texto de la sección «Resultado»                                    |
| `gallery`      | No          | Lista de imágenes con `src` y `alt` para la galería                |

Ejemplo mínimo:

```yaml
---
title: "Mi proyecto"
description: "Una descripción breve del proyecto."
cover: ../../assets/images/projects/mi-proyecto.webp
coverAlt: "Portada de Mi proyecto"
published: true
order: 1
date: 2026-01-15
technologies:
  - Astro
  - TypeScript
demo: "https://ejemplo.com"
github: "https://github.com/usuario/mi-proyecto"
---
```

El cuerpo Markdown se muestra al final de la ficha, después de las secciones estructuradas.

### Imágenes

Coloca las portadas y capturas en `src/assets/images/projects/` y referéncialas desde el frontmatter con una ruta relativa. Astro las optimiza, las convierte a WebP y genera los tamaños necesarios durante la compilación.

La imagen para compartir en redes se encuentra en `public/og-image.jpg`.

### Paletas de colores

Las paletas viven en `src/config/themes.ts`. Cada una define colores para fondo, superficie, texto, enlaces, botones, bordes y foco. A partir de ellos se generan las variables CSS (`--color-bg`, `--color-text`, etc.).

- Tema inicial: `petal`.
- Clave de persistencia: `portafolio-tema`.
- El selector muestra etiquetas neutras («Paleta 1», «Paleta 2»...) y no revela los nombres internos.

Al añadir o quitar una paleta, actualiza el tipo `ThemeId`, el arreglo `themes` y las comprobaciones visuales de contraste. La barra de desplazamiento usa `--color-link` sobre `--color-bg-alt` y `--color-link-hover` al pasar el cursor; en Firefox se aplica mediante `scrollbar-color` y en navegadores WebKit mediante `::-webkit-scrollbar`.

## Accesibilidad

El proyecto busca cumplir WCAG 2.2 AA:

- Enlace «Saltar al contenido».
- Navegación con `aria-current`, menú móvil con `aria-expanded` y cierre con `Escape`.
- Selector de paletas operable con teclado y flechas, con estado `aria-pressed` y mensajes en una región `aria-live`.
- Foco visible en todos los controles.
- Contraste revisado en las ocho paletas.
- Animaciones y desplazamiento suave desactivados cuando el sistema solicita movimiento reducido.
- Imágenes con texto alternativo obligatorio en el esquema de contenido.

## Despliegue en Vercel

El repositorio incluye `vercel.json` con la configuración estática:

- Comando de instalación: `pnpm install --frozen-lockfile`
- Comando de compilación: `pnpm build`
- Directorio de salida: `dist`

Para desplegar, importa el repositorio en Vercel o ejecuta:

```bash
pnpm dlx vercel --prod
```

Recuerda actualizar `siteConfig.url` en `src/config/content.ts` si el dominio final cambia.

## Comprobaciones antes de publicar

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm build
```

El resultado de producción se genera en `dist/` y puede servirse con `pnpm preview`.
