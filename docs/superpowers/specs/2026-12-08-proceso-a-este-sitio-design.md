# «Cómo trabajo» pasa a «Este sitio» · diseño corto

Bryan, 2026-12-08: la sección 03 «Proceso de trabajo con IA» le parece rara para un reclutador que revisa cientos de postulantes. Pidió quitarla y que el proceso quede como un proyecto más en Experiencia.

## Por qué

- Ninguno de los 12 portafolios revisados tiene una sección de proceso (Brittany Chiang, leerob, Paco Coursey, Anthony Fu, Jhey Tompkins, Rauno Freiberg, Carlos Azaustre, Manz, midudev, MoureDev, entre otros). Todos siguen el esquema: presentación, experiencia o proyectos, escritos y contacto.
- El reclutador revisa poco: 7,4 s en la primera revisión de un CV (TheLadders, 2018). Los seis responsables de contratación que consultó The Muse leen la presentación y los proyectos, y quieren ver el proceso dentro de cada proyecto, no en una sección aparte.
- Usar bien la IA sí pesa al contratar (Work Trend Index 2024: el 66 % de los líderes no contrataría a alguien sin habilidades de IA). Por eso el proceso no se borra: se muestra como prueba dentro de un proyecto. Además, sigue cumpliendo el principio «Claude, dicho abiertamente» del SPEC.

## Enfoques

- **A. Quitar la sección y agregar «Este sitio» a «Otros proyectos» (elegido).** El proceso queda dentro de un proyecto y se puede verificar en el repo. Brittany Chiang lista su propio sitio entre sus proyectos.
- B. Quitarla sin reemplazo. Se pierde la única prueba pública de cómo trabaja Bryan con IA.
- C. Dejar una sola línea con enlace en el hero. Un hero para reclutadores no es lugar para esto, y la frase quedaría suelta, sin contexto.

## Qué cambia

- Sale la sección `#ia` de `/` y `/en/`: el componente, su CSS, los textos `ciclo`, `iaKicker`, `iaH2` y `comoTrabajo`, y el enlace «cómo trabajo» / «how I work» del menú.
- «Este sitio» entra primero en «Otros proyectos» (empezó en 2026-11, el más reciente de esa lista).
- La bajada de Experiencia pasa a «Ocho proyectos: cinco en CorAll D&R, dos de cursos de la UPAO y este sitio. Primero, …» (el resto igual). La de «Otros proyectos» suma «y este sitio».
- `Origen.tipo` suma `'propio'`, con la etiqueta «Proyecto personal» / «Personal project».
- `Proyecto` suma un campo opcional `enlace` (texto + href) que la fila abierta muestra al final. Solo lo usa «Este sitio», para «ver el diseño y el plan de cada parte en GitHub →».
- `SPEC.md`: Experiencia pasa a ocho proyectos, sale la capacidad «Con IA, sin dejar de aprender» y el principio «Claude, dicho abiertamente» apunta a la fila de «Este sitio».

## La fila (textos para aprobar)

Todo sale de textos que Bryan ya aprobó en la sección 03 o de datos del repo. Nada nuevo inventado.

| campo | es | en |
|---|---|---|
| rol | DISEÑO Y DESARROLLO | DESIGN AND DEVELOPMENT |
| desde | 2026-11 (primer commit: 17-nov) | — |
| resumen | Este portafolio: el diseño, el plan y los tests de cada parte están en su repositorio. | This portfolio: the design, plan and tests of every part are in its repository. |

Al implementar, «hecho junto a Claude» salió del resumen: el test «no dan protagonismo a la IA» (rol, resumen, lo construido e hitos) lo prohíbe. Claude queda dicho en «qué hice».
| qué hice | Diseñé y construí el sitio junto a Claude, con el mismo proceso en cada parte: entender qué se necesita, comparar bocetos y aprobar un diseño escrito, un plan por tareas chicas con sus tests escritos antes del código, y code review por tarea y del cambio completo. La IA escribe código rápido; preguntar, entender, decidir y revisar es mi trabajo. | I designed and built the site alongside Claude, with the same process for every part: understand what is needed, compare sketches and approve a written design, a plan of small tasks with tests written before the code, and code review per task and of the whole change. AI writes code fast; asking, understanding, deciding and reviewing is my job. |
| lo que construí | 1. Un diseño escrito y aprobado antes de cada parte, con bocetos para comparar. 2. Tests escritos antes del código, que corren en cada deploy con GitHub Actions. 3. Un mundo pixel art dibujado con código, animado solo con CSS y quieto con movimiento reducido. 4. Lighthouse 100 en móvil en rendimiento, accesibilidad, buenas prácticas y SEO. 5. Español e inglés con el mismo contenido. | (traducción directa) |
| stack | Astro · TypeScript · Cloudflare Pages · GitHub Actions · Vitest · Lighthouse | — |
| enlace | ver el diseño y el plan de cada parte en GitHub → (`docs/superpowers`) | see the design and plan of every part on GitHub → |
| equipo, reto, escena | sin | — |

## Lo que queda a criterio del que construye

- El sprite de la fila: los de «Otros proyectos» no se muestran (va el edificio); se usa `maestro` solo para cumplir el tipo.
- Los tests de `#ia` se borran. Los de Experiencia que cuentan proyectos o índices se ajustan al nuevo orden.
