# teodev.cl: handoff

Actualizado el 2026-12-25. Léelo completo antes de seguir. Se trabaja en español.

Este repo es **público**: nada de secretos, notas privadas ni borradores.

## Qué es

El portfolio de teodev.cl pasa a ser el blog personal de Alfredo Saavedra ("Teo"), en primera persona.

**Estado:** diseño aprobado y sitio programado en la rama `blog`, con commit en su PC, **sin push**. `main` sigue siendo el portfolio. Cómo correrlo y cómo escribir un artículo: `README.md`.

## Decidido por Alfredo

- **Se rehace todo desde cero**, logo incluido. Se conserva la foto (`src/assets/alfredo.webp`; Astro la aligera al construir).
- El portfolio anterior queda guardado en la rama `teodev-portfolio`, que **no se toca**.
- **Temas:** tecnología en general y sobre todo IA: cómo es trabajar con ella hoy comparado con hace un par de años, herramientas, páginas que valen la pena y, a veces, trabajos suyos hechos con IA.
- **Nombre:** se presenta como **Alfredo Saavedra**, sin desligarse de **Teo** (dominio, cuentas y logo).
- **Portada:** todo en una sola columna, con su foto redonda y completa (sin recortar el cuerpo, como en el portfolio) a la izquierda y la presentación corta al lado, centrada en altura con la foto, como en steipete.me. Letra más chica que en las primeras maquetas. "Sobre mí" empieza igual. Debajo, las publicaciones con título, fecha y algo breve. El texto parte por los temas y deja Accenture en una frase corta al final. Se refina más adelante.
- **Enlaces:** página aparte, como "Sobre mí", con páginas que valen la pena y también herramientas.
- **El título viaja:** al tocar un artículo, su título se mueve desde la lista hasta el encabezado del artículo, y de vuelta, para que no se sienta el cambio de página. Ver "Transición entre páginas".
- **Sobre mí:** el trabajo actual es Accenture, sin cargo ni nombres de empresas anteriores. Su historia (foros, firmas, dos carreras sin terminar, de diseñador a full stack, titulado de Ingeniería en Informática en 2026) sale de lo que contó. En "Fuera del código" cuenta que es DJ (DJ730) y que tiene una perrita con la que sale todos los días, con foto.
- **Sin aviso de opiniones:** lo sacó por obvio. El pie lleva solo los íconos.
- **Contacto:** todos con ícono: LinkedIn (`teoisnotdead`, confirmado), GitHub (`teoisnotdead`), y X (`@teoisnotdead`). Sin WhatsApp ni formulario. El correo se sacó por ahora: agregarlo en `src/data/site.ts`, con su ícono, cuando exista `hola@teodev.cl`.
- **Publicaciones:** pueden llevar videos de YouTube e imágenes. También GIF, didácticos o de memes. Los artículos de ejemplo ya se borraron.
- **Buscador:** ícono de lupa en la cabecera y página propia, como en steipete.me.
- **Cuántos artículos:** los 5 más nuevos en la portada, con un enlace a todos; ahí van por año, de a 10 por página. Lo decidió Claude a pedido suyo.
- **Proyectos en "Lo que he construido":** Lytra Term y Lytra Notes. Los trackers no, por ser muy de juegos. El repo de Lytra Notes es privado: va sin enlace.
- **Su perrita se llama Kuky.** Foto en `src/assets/kuky.webp`, recortada y sin datos de ubicación. Toda foto que se suba va sin esos datos.
- **Primer artículo:** cómo cambió su forma de trabajar con IA en los últimos dos años. Aprobado y en el sitio: "Programar con IA se sentía como hacer trampa". Ajustar la fecha al día en que se publique. El primer borrador le pareció robótico: los artículos van como un relato continuo, con sus palabras.
- **Música:** le gusta la electrónica, bastante el EDM, pero pone de todo.
- **Logo de DJ730:** `src/assets/dj730.svg`, la versión que dice "DJ", sacada del vector original. En "Sobre mí" va en blanco sobre el morado.
- **Todo en inglés menos el texto que ve el usuario:** variables, archivos, comentarios, README y direcciones (`/posts/`, `/links/`, `/about/`, `/search/`).
- **TypeScript 7.** Sin ESLint: su versión para TypeScript todavía no lo soporta, y no lo cree necesario.
- **Imagen al compartir** (`public/og.jpg`): solo su foto, cuadrada, como steipete.me. La misma en todas las páginas y artículos. Descartó las moradas con el logo.
- **Enlaces externos en otra pestaña**, para no sacar a nadie del blog. Lo hace `src/middleware.ts` en todas las páginas y artículos; los internos siguen en la misma.
- **Se queda en Netlify** (cambió de idea el 2026-12-25; antes era Vercel). El dominio ya está ahí. Configuración en `netlify.toml`, que se salta el complemento de Next.js que quedó instalado en el proyecto de Netlify.
- **Blogs que le gustaron:** steipete.me, maggieappleton.com y leerob.com, sobre todo cómo se presentan. Le gusta lo minimalista.

## Logo (elegido)

"teo" escrito con plumón junto a **Alfredo Saavedra** en Outfit 500. Ícono: el **7/T** a mano, por 730, que es "teo" en números.

| Archivo (`docs/marca/`) | Uso |
|---|---|
| `teo.svg` | Sobre fondo claro |
| `teo-claro.svg` | Sobre fondo oscuro |
| `icono.svg` | Ícono desde 40 px |
| `icono-chico.svg` | Ícono hasta 32 px (favicon), con el trazo más grueso |
| `icono-circulo.svg` | Fotos de perfil |

- Morado `#6a35d0`; sobre fondo oscuro, `#a582f7`. Texto `#17181c`. También puede ir todo en negro o en blanco.
- El nombre es texto en Outfit 500, `letter-spacing: -0.025em`, en una línea (cabecera) o en dos.
- "teo" no debe pesar más que el nombre: en la cabecera va un poco más chico que en la maqueta.
- No le gustó el azul ni la letra clásica (Newsreader) para el logo.

## Cómo está hecho

- Astro 7, Tailwind 4 y TypeScript 7.1, sitio estático, publicaciones en Markdown o MDX (para los videos). pnpm. Se publica en Netlify.
- `pnpm check` revisa los tipos también dentro de los `.astro`, con `@astrojs/ts-content-mapper`. Es experimental: `astro check` no funciona con TS 7 y Astro lo va a retirar.
- El buscador es Pagefind. El índice se crea en `pnpm build`; con `pnpm dev` se usa el último.
- `<Placeholder>` envuelve lo que falta escribir. Si queda alguno, la construcción de producción de Netlify falla a propósito.
- **Dos formatos:** artículos, y la página de Enlaces (`src/data/links.ts`).
- **Publicar:** Alfredo cuenta la idea, se arma el borrador fuera del repo, lo revisa en su PC y, con su OK, se sube.

## Transición entre páginas

Se llama View Transitions y es CSS, sin librerías:

- En todas las páginas: `@view-transition { navigation: auto; }`.
- El título de cada artículo en la lista y el `h1` de ese artículo llevan el mismo `view-transition-name`, único por artículo (`title-<id>`). En Astro equivale a `transition:name`; preferir lo nativo antes que `<ClientRouter />`.
- Con `prefers-reduced-motion: reduce`, sin animación.
- Chrome, Edge y Safari recientes lo soportan entre páginas; Firefox, de forma parcial. Sin soporte, el enlace abre normal. 
- Hecho y probado en Chrome, de ida y de vuelta (`titleTransition` en `src/lib/posts.ts`).

## Lo siguiente, en orden

1. Cambios que pida Alfredo al revisar el sitio en su PC. Subir la rama `blog` solo con su OK.
2. Textos: refinar la presentación y escribir más artículos. Ya no queda ningún `<Placeholder>`.
3. Publicar en Netlify: subir `blog`, revisar la vista previa y, con su OK, pasarla a `main`. Ojo: un push a `main` publica en teodev.cl.

## Falta de Alfredo

- Más enlaces, cuando encuentre algo que valga la pena.

## Reglas

- No hacer commit ni push sin su OK.
- No inventar experiencia, cifras, proyectos ni opiniones: los artículos salen de lo que él cuente.
- Avisarle al pasar de una etapa a otra, sin adelantarse.
