# «Cómo trabajo» pasa a «Este sitio» · plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Quitar la sección 03 «Proceso de trabajo con IA» de `/` y `/en/` y agregar «Este sitio» como primer proyecto de «Otros proyectos», con el proceso como prueba y un enlace al repo.

**Architecture:** El proyecto nuevo es un dato más en `proyectos` (`site.ts`) con su traducción en `textos` (`site.en.ts`). `Proyectos.astro` ya renderiza las filas. Solo se agrega un campo opcional `enlace`, que la fila abierta muestra al final. La sección `#ia` se borra entera: el componente, su CSS, los textos y el enlace del menú.

**Tech Stack:** Astro 7 · TypeScript · Vitest + happy-dom + Astro Container.

**Spec:** `docs/superpowers/specs/2026-12-08-proceso-a-este-sitio-design.md`

## Global Constraints

- Los textos de la fila son exactamente los de la tabla «La fila» del spec (los en inglés están abajo, en la Task 2). Nada inventado.
- Sin JS nuevo: `/` sigue con 2 `<script>` como máximo, sin contar el JSON-LD.
- Sin colores nuevos. La etiqueta «Proyecto personal» usa el estilo base de `.origen`, no el de `.upao`.
- El texto visible de `/` no nombra herramientas del proceso (hallmark, ponytail, superpowers, safety-net). El href a `docs/superpowers` sí se permite, como ya lo permite el test «no nombra herramientas».
- Lighthouse móvil 100 en `/` y `/en/`, con CLS 0.

## Review Focus

1. Que no quede nada huérfano de `#ia`: un `href="#ia"`, `ciclo.css` importado o el texto «cómo trabajo» / «how I work». Lo cubre el test de la Task 1.
2. `/en/` no puede mostrar textos de la fila en español («Este sitio», «Proyecto personal»). Lo cubre el test en inglés de la Task 2.
3. El enlace al repo tiene que funcionar con el teclado y tener contraste dentro de la fila abierta. Se revisa en la captura y con Lighthouse.
4. La fila sin equipo ni reto no debe mostrar «Equipo:» ni «El reto:» vacíos. El código ya lo condiciona, y lo comprueba el test de la Task 2.
5. Los índices de los tests de datos en inglés (`proyectosEn[5]`, `[6]`) se corren un lugar. Lo cubre la Task 2.

---

### Task 1: Sale la sección «Cómo trabajo»

**Files:**
- Delete: `src/components/pro/ComoTrabajo.astro`, `src/styles/ciclo.css`
- Modify: `src/views/Pro.astro` (sale el import, `<ComoTrabajo>` y el `<a href="#ia">` del menú)
- Modify: `src/i18n.ts` (salen `nav.ia`, `iaKicker`, `iaH2` y `ciclo` en es/en; sale `comoTrabajo` de `contenido()` y de los imports)
- Modify: `src/data/site.ts` (sale `comoTrabajo`), `src/data/site.en.ts` (sale `comoTrabajoEn`)
- Modify: `tests/pro.test.ts` (sale `describe('/ · cómo trabajo')` y el import de `comoTrabajo`; en «enlaza a las secciones» sale `'#ia'`), `tests/en.test.ts` (sale `describe('/en/ · cycle of how I work')`), `tests/data.test.ts` (sale «comoTrabajo es un texto no vacío» y su import)

- [ ] **Step 1: Write the failing test.** En `tests/pro.test.ts`, en lugar de `describe('/ · cómo trabajo')`:

```ts
describe('/ · sin sección de proceso', () => {
  it('no queda la sección ni su enlace', () => {
    expect(index.querySelector('#ia')).toBeNull();
    expect(index.querySelector('a[href="#ia"]')).toBeNull();
    expect(text(index.querySelector('header'))).not.toContain('cómo trabajo');
  });
});
```

Y en `tests/en.test.ts`, en lugar de `describe('/en/ · cycle of how I work')`, un `describe('/en/ · no process section')` con `expect(en.querySelector('#ia')).toBeNull()` y `expect(text(en.querySelector('header'))).not.toContain('how I work')`.

- [ ] **Step 2:** `npx vitest run tests/pro.test.ts tests/en.test.ts` → FAIL en «no queda la sección ni su enlace».
- [ ] **Step 3:** Borrar y quitar todo lo listado en **Files**.
- [ ] **Step 4:** `npx vitest run && npm run build` → todo verde; el build termina en `Complete!`.
- [ ] **Step 5:** `git add -A src tests && git commit -m "feat: sale la sección Cómo trabajo de / y /en/"`

### Task 2: «Este sitio» en Otros proyectos

**Files:**
- Modify: `src/data/site.ts`: `Origen.tipo` suma `'propio'`; `Proyecto` suma `enlace?: { texto: string; href: string }`; el proyecto nuevo va en `proyectos` justo después de Corall-ERP (índice 2).
- Modify: `src/data/site.en.ts`: entrada `'Este sitio'` en `textos`, con `name`, `rol`, `origen`, `resumen`, `did`, `construi` y `enlace` en inglés. Si `textos` no admite `enlace`, se suma al `Pick`.
- Modify: `src/components/pro/Proyectos.astro`: en `.abierto`, después de `.stack`, `{p.enlace && <a class="mono enlace" href={p.enlace.href}>{p.enlace.texto}</a>}`.
- Modify: `src/styles/proyectos.css`: `.abierto .enlace`, con el color de enlace del sitio (hereda `a`) y separado de `.stack`.
- Modify: `src/i18n.ts`: `proyectosLede` y `otrosLede` en es/en.
- Modify: `SPEC.md`: la línea de Experiencia (ocho proyectos, «Este sitio» primero en Otros), sale la línea «"Con IA, sin dejar de aprender"…» y el principio «Claude, dicho abiertamente» dice que el proceso está en la fila de «Este sitio».
- Test: `tests/pro.test.ts`, `tests/en.test.ts`.

**Interfaces:**
- Produces: `Origen = { tipo: 'empresa' | 'curso' | 'propio'; nombre: string }`; `Proyecto.enlace?: { texto: string; href: string }`.

**El dato (`site.ts`):**

```ts
{
  name: 'Este sitio',
  sprite: 'maestro',
  rol: 'DISEÑO Y DESARROLLO',
  origen: { tipo: 'propio', nombre: 'Proyecto personal' },
  desde: '2026-11',
  resumen: 'Este portafolio, hecho junto a Claude: el diseño, el plan y los tests de cada parte están en su repositorio.',
  did: 'Diseñé y construí el sitio junto a Claude, con el mismo proceso en cada parte: entender qué se necesita, comparar bocetos y aprobar un diseño escrito, un plan por tareas chicas con sus tests escritos antes del código, y code review por tarea y del cambio completo. La IA escribe código rápido; preguntar, entender, decidir y revisar es mi trabajo.',
  construi: [
    'Un diseño escrito y aprobado antes de cada parte, con bocetos para comparar.',
    'Tests escritos antes del código, que corren en cada deploy con GitHub Actions.',
    'Un mundo pixel art dibujado con código, animado solo con CSS y quieto con movimiento reducido.',
    'Lighthouse 100 en móvil en rendimiento, accesibilidad, buenas prácticas y SEO.',
    'Español e inglés con el mismo contenido.',
  ],
  enlace: { texto: 'ver el diseño y el plan de cada parte en GitHub →', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/tree/main/docs/superpowers' },
  people: { companeros: [], supervisores: [], gerentes: [] },
  stack: ['Astro', 'TypeScript', 'Cloudflare Pages', 'GitHub Actions', 'Vitest', 'Lighthouse'],
}
```

**Inglés (`textos['Este sitio']`):** name `This site` · rol `DESIGN AND DEVELOPMENT` · origen `{ tipo: 'propio', nombre: 'Personal project' }` · resumen `This portfolio, built alongside Claude: the design, plan and tests of every part are in its repository.` · did `I designed and built the site alongside Claude, with the same process for every part: understand what is needed, compare sketches and approve a written design, a plan of small tasks with tests written before the code, and code review per task and of the whole change. AI writes code fast; asking, understanding, deciding and reviewing is my job.` · construi `['A written, approved design before every part, with sketches to compare.', 'Tests written before the code, running on every deploy with GitHub Actions.', 'A pixel art world drawn with code, animated with CSS only and still under reduced motion.', 'Lighthouse 100 on mobile for performance, accessibility, best practices and SEO.', 'Spanish and English with the same content.']` · enlace texto `see the design and plan of every part on GitHub →`, mismo href.

**Bajadas (`i18n.ts`):**

| clave | es | en |
|---|---|---|
| `proyectosLede` | `Ocho proyectos: cinco en CorAll D&R, dos de cursos de la UPAO y este sitio. Primero, los dos en los que más diseñé, decidí la arquitectura y definí los flujos.` | `Eight projects: five at CorAll D&R, two from UPAO courses and this site. First, the two where I did the most design work and made the architecture and workflow decisions.` |
| `otrosLede` | `Encargos más acotados en CorAll D&R, proyectos de cursos de la UPAO y este sitio.` | `Smaller assignments at CorAll D&R, UPAO course projects and this site.` |

- [ ] **Step 1: Write the failing tests.**

En `tests/pro.test.ts`:
- en «se llama Experiencia y lleva su bajada», el texto nuevo de `proyectosLede`;
- en «Otros proyectos: un h3 y una fila…», el `otrosLede` nuevo y las filas `['Este sitio', 'Comphill', 'Totem Multimedia', 'CCAE', 'Control de asistencia IoT', 'Reconocimiento facial']`;
- un `it` nuevo dentro de `describe('/ · proyectos')`:

```ts
it('Este sitio: proyecto personal, sin equipo ni reto, con enlace al proceso', () => {
  const f = filas()[0];
  const origen = f.querySelector('summary .origen');
  expect(text(origen)).toBe('Proyecto personal');
  expect(origen?.classList.contains('upao')).toBe(false);
  expect([...f.querySelectorAll('ul.construi li')].map(text)).toHaveLength(5);
  expect(f.querySelectorAll('summary .edificio .piso').length).toBe(5);
  expect(f.querySelector('.gente')).toBeNull();
  expect(f.querySelector('[data-challenge]')).toBeNull();
  const a = f.querySelector('.abierto a.enlace');
  expect(text(a)).toBe('ver el diseño y el plan de cada parte en GitHub →');
  expect(a?.getAttribute('href')).toBe('https://github.com/BMarin2003/portafolio-bmarin2003/tree/main/docs/superpowers');
});
```

En `tests/en.test.ts`:
- la `proyectosLede` y la `otrosLede` en inglés;
- en «cambian solo los textos»:
  - `proyectosEn.slice(0, 2)` y `slice(3, 6)` con los mismos nombres que en español;
  - `proyectosEn[2].name === 'This site'`;
  - `slice(6)` igual a `['IoT attendance control', 'Face recognition']`;
  - los `origen.nombre` UPAO pasan a `[6]` y `[7]`;
  - la regla del nombre pasa a `expect(en.name === p.name, p.name).toBe(p.origen.tipo === 'empresa')`;
- un test `it('This site row is in English', …)`: la primera fila dice `Personal project` y `This site`, el enlace dice `see the design and plan of every part on GitHub →` y `/en/` no contiene `Este sitio` ni `Proyecto personal`.

- [ ] **Step 2:** `npx vitest run tests/pro.test.ts tests/en.test.ts` → FAIL en las bajadas, en las filas y en los tests nuevos.
- [ ] **Step 3:** Implementar los datos, las bajadas, el campo `enlace` y el `SPEC.md` según lo de arriba.
- [ ] **Step 4:** `npx vitest run && npm run build` → todo verde; el build termina en `Complete!`.
- [ ] **Step 5:** `git add -A src tests SPEC.md && git commit -m "feat: Este sitio entra en Otros proyectos con su proceso"`

### Verificación final (controlador)

1. Captura de la fila «Este sitio» abierta a 1440 y a 375 px, en `/` y `/en/`. A 375 px, `document.documentElement.scrollWidth <= 375`.
2. Lighthouse móvil, 3 corridas en `/` y `/en/` contra `npx astro preview --port 4322`. Se espera 100 en todo y CLS 0.
3. Skill `antes-de-entregar` (landing), sin ninguna «falla».
