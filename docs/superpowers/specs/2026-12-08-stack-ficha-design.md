# Stack como ficha técnica · diseño corto

**Boceto aprobado:** «Stack A · ficha técnica» en el lienzo de bocetos.

## Intención
La sección Stack (02) hoy son 6 pestañas con 41 herramientas y conteos de uso. Es mucho para lo poco que cambia el stack, y repite lo que Experiencia ya muestra por proyecto. Se reduce a una ficha corta y técnica que un reclutador lee en segundos.

Referencias revisadas: midudev, MoureDev, Adevsays y Brittany Chiang no tienen sección de stack (las tecnologías van por proyecto); Adrián lo resume en un bloque de pocas líneas. La ficha sigue esa idea con el lenguaje visual del sitio (cuadro de rótulo de plano, como el cartel de Experiencia), no el de una terminal.

## Objetivos
- Una ficha: arriba los lenguajes; debajo 5 filas, cada una con su monigote, su nombre de área y sus herramientas.
- Enfoque técnico, más la fila de método (decisión de Bryan, para no perder al capataz). Fuera: Documentación y conocimiento.
- Sin pestañas, sin conteos y sin JS.

## No objetivos
- Sección de certificaciones: espera a que haya más de un certificado que valga (los de LinkedIn Learning no cuentan).
- Cambiar el hero: sus 6 monigotes y sus nombres de área se quedan.

## Contenido aprobado
| Fila | Herramientas |
|---|---|
| Lenguajes | TypeScript · SQL · Python |
| Planificación y método | Scrum · Kanban, y debajo el certificado: Programa de especialización en Metodologías Ágiles · IED Stratton · 120 h · 19/20 |
| Backend y datos | Bun · Elysia · PostgreSQL · Drizzle · Redis · FastAPI |
| Frontend y diseño | React · Ant Design · Astro · React Native |
| Infraestructura y despliegue | Docker · Cloudflare · GitHub Actions · Turborepo |
| Calidad y seguridad | Playwright · Vitest · Lighthouse · Sentry |

## Enfoques considerados
- **A · Ficha corta (elegida):** junta las palabras clave en un vistazo; la sección baja a ~¼ de su alto.
- **B · Sin sección:** el stack solo en las etiquetas de Experiencia. Más simple, pero se pierde el resumen y hay que mover menú, botón del hero y certificado.
- **C · Fila de la cuadrilla:** los monigotes en fila con 3 herramientas cada uno. Más alto que A y repite el hero.

## Decisiones de construcción (mías, corregibles)
- `oficios` sigue con 6 áreas (el hero las usa). Documentación queda con `tags: []`; la ficha muestra las áreas con herramientas. El campo `cert` se queda en Planificación.
- Nueva lista `lenguajes` en los datos (igual en inglés).
- Las filas usan los nombres de área de siempre, para calzar con los monigotes del hero (el boceto los acortaba).
- La celda derecha de la cabecera dice «ficha técnica · Bryan Marin» en vez de una fecha, que quedaría vieja.
- H2 «Stack» / «Stack»; bajada: «Con lo que construyo en el día a día. Qué usé en cada proyecto está en Experiencia.» con enlace a `#proyectos`. Inglés: «What I build with day to day. What I used on each project is in Experience.»
- Salen `src/lib/uso.ts`, su test y los textos `areas.*` de i18n, que quedan sin uso. `areas.css` se reescribe para la ficha.
- Se mantienen el id `#oficios`, el menú «stack» y el botón «ver stack» del hero.
- Móvil: la fila pasa a monigote + área arriba y herramientas debajo.

## Restricciones
- Nada inventado: cada herramienta sale de la lista aprobada.
- Contraste AA de los textos nuevos en `tests/contraste.test.ts`.
- Lighthouse móvil 100 en `/` y `/en/`, CLS 0.
- SPEC.md actualizado.

## Para quien construya
Estilos exactos de la ficha, el orden de los tests y el texto del monigote para lectores de pantalla (los monigotes son decorativos: `aria-hidden`).
