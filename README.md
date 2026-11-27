# Portafolio — Juan Sebastián Ferreira Pabón

Sitio personal: una página principal con anclas y una página por caso de estudio
(`/proyectos/<slug>`). Vite + React + TypeScript + Tailwind CSS v4 + React Router.

## Comandos

```bash
npm install
npm run dev        # http://localhost:5320
npm run build      # genera dist/ con un HTML prerenderizado por ruta
npm run preview    # sirve dist/ en http://localhost:5321
```

`npm run build` compila el cliente, hace un build SSR y ejecuta `scripts/prerender.mjs`,
que escribe `dist/index.html`, `dist/proyectos/<slug>/index.html` y `dist/404.html`.
Así cada caso de estudio tiene su propio título y descripción al compartirlo en
LinkedIn o Telegram, y el contenido se ve aunque JavaScript no cargue.

> `npm run preview` solo encuentra las páginas de proyecto con barra final
> (`/proyectos/horario/`). Vercel y Netlify las sirven también sin ella.

## Editar contenido (sin tocar componentes)

| Quiero cambiar…                              | Archivo                     |
| -------------------------------------------- | --------------------------- |
| Proyectos, orden, estado, capturas           | `src/data/projects.ts`      |
| Nombre, títulos, bio, foto, CV, contacto     | `src/data/profile.ts`       |
| Herramientas y nivel de cada una             | `src/data/stack.ts`         |
| Formación y trayectoria                      | `src/data/education.ts`     |
| Principios de "Cómo trabajo"                 | `src/data/principles.ts`    |
| Colores (claro y oscuro)                     | `src/styles/globals.css`    |

### Idiomas

El español está en `/` y el inglés en `/en/` (casos en `/en/projects/<slug>`). Son páginas reales, prerenderizadas.

| Textos en inglés                                             | Archivo                   |
| ------------------------------------------------------------ | ------------------------- |
| Proyectos                                                    | `src/data/en/projects.ts` |
| Perfil, servicios, principios, trayectoria, niveles, estados | `src/data/en/site.ts`     |
| Botones y títulos de la interfaz (los dos idiomas)           | `src/lib/i18n.ts`         |

Si cambias un texto en español, cambia también su traducción. Lo que no esté traducido se muestra en español.
La galería en inglés sigue el mismo orden que en español.

- **Portadas del carrusel:** siempre 16:10 (por ejemplo 2000×1250), para que se vean enteras y centradas.
- **Ocultar o mostrar un proyecto:** `visible: true | false`. El sistema de reservas está oculto.
- **Orden:** `group` (`destacados`, `productos`, `marcas-rd`) y luego `order` dentro del grupo.
- **Capturas:** van en `public/images/projects/<slug>/`. Si tienes versión clara y oscura,
  usa `light` y `dark`; el sitio cambia la imagen con el tema.
- **Hueco pendiente:** `{ type: "placeholder", label: "..." }` muestra un recuadro marcado
  como "Pendiente".

- **Mapas de "Cómo funciona":** `src/data/maps.ts` (piezas, conexiones y textos en los dos idiomas).

Busca `TODO` en `src/data/` para ver lo que falta.

## Pendientes

- [ ] Foto: `profile.photo` (recomendado 800×1000, WebP). Mientras tanto se ve un monograma.
- [ ] CV en PDF en `public/cv/` y su ruta en `profile.cv`. Sin él, el botón no aparece.
- [ ] Dominio definitivo en `profile.siteUrl` (activa la URL canónica y la imagen para redes).
- [ ] Etapa de Horario (`statusNote`), p. ej. "En beta privada".
- [ ] Captura del panel de finanzas con datos de ejemplo (no reales).
- [ ] Enlaces a repositorios (`links.repo`) si se hacen públicos. Hoy son privados.

## Despliegue

Es un sitio estático: sirve la carpeta `dist/`.

- **Vercel:** framework "Vite", build `npm run build`, salida `dist`.
- **Netlify:** build `npm run build`, publish `dist`.
- **cPanel:** sube el contenido de `dist/` a `public_html`.

No hace falta regla de reescritura: todas las rutas existen como archivos y las
desconocidas caen en `404.html`.

## Decisiones

- **Sin Framer Motion.** Las apariciones usan `IntersectionObserver` y transiciones CSS,
  respetan `prefers-reduced-motion` y no ocultan nada que ya esté en pantalla al cargar.
- **Tema sin parpadeo.** Un script en línea en `index.html` aplica el tema antes de pintar:
  la preferencia guardada o, si no hay, la del sistema.
- **Estilo clásico:** marfil, azul marino y latón; títulos en Newsreader (serif) y texto en Source Sans 3,
  servidas desde el propio sitio vía Fontsource. Los prototipos de otras direcciones están en `public/propuestas/`.
- **Nivel de herramientas:** escala de 1 a 5 con un significado concreto por nivel (en vez de porcentajes),
  más el número de proyectos de la página donde se usó cada herramienta, calculado solo desde `projects.ts`.
  Ajusta los niveles en `src/data/stack.ts`.
