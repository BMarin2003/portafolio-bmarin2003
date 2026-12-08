# Stack como ficha técnica · plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar las 6 pestañas de la sección Stack (02) de `/` y `/en/` por una ficha corta: los lenguajes arriba y 5 filas (área con su monigote y sus herramientas).

**Architecture:** `oficios` sigue con 6 áreas, porque el hero las usa. La ficha muestra solo las que tienen `tags`. `Oficios.astro` se reescribe sin radios ni conteos, y `areas.css` pasa a tener los estilos de la ficha. Sale `src/lib/uso.ts` junto con todo lo que solo existía para él (`esteSitio`, los textos `areas.*`).

**Tech Stack:** Astro 7 · CSS · Vitest + happy-dom + Astro Container.

**Spec:** `docs/superpowers/specs/2026-12-08-stack-ficha-design.md` (boceto «Stack A · ficha técnica» en el lienzo).

## Global Constraints

- Nada inventado: solo las herramientas de la tabla «Contenido aprobado» del spec, en ese orden.
- Sin JS nuevo: `/` sigue con 2 `<script>` como máximo, sin contar el JSON-LD.
- Solo tokens de `global.css` (`--text`, `--text-2`, `--muted`, `--accent`, `--panel`, `--bg`, `--line`, `--line-2`, `--mono`). Esos colores ya los cubre `tests/contraste.test.ts`; no se agregan colores nuevos.
- Monigotes decorativos: `Sprite` ya sale con `aria-hidden="true"`.
- Se mantienen `id="oficios"`, el menú «stack» y el botón «ver stack» del hero.
- El hero sigue con 6 monigotes y sus nombres de área (`tests/obra.test.ts` no cambia).
- Lighthouse móvil 100 en `/` y `/en/`, con CLS 0.

## Review Focus

1. Celular a 375 px: la fila más larga (Backend, 6 herramientas) no debe generar scroll horizontal. Se comprueba con captura a 375 px en la verificación.
2. `/en/` no puede mostrar textos de la ficha en español («lenguajes», «ficha técnica», la bajada). Lo cubre el test en inglés del paso 1.
3. Documentación y conocimiento (`tags: []`) no debe aparecer como fila vacía. Lo cubre el test «5 filas».
4. El certificado va solo en la fila de Planificación y sin el DNI. Se mantiene el test que ya existe.
5. Movimiento reducido: los monigotes quedan quietos. Ya lo resuelve `sprites.css`; se revisa en la captura.

---

### Task 1: La ficha técnica

**Files:**
- Modify: `src/data/site.ts` (tags de `oficios`, nueva `lenguajes`, sale `esteSitio`)
- Modify: `src/data/site.en.ts` (sale `esteSitioEn` y su import)
- Modify: `src/i18n.ts` (sale la clave `esteSitio` de `contenido`; textos de la ficha)
- Rewrite: `src/components/pro/Oficios.astro`, `src/styles/areas.css`
- Delete: `src/lib/uso.ts`, `tests/uso.test.ts`
- Modify: `tests/pro.test.ts` (reemplaza `describe('/ · áreas')`), `tests/en.test.ts` (reemplaza `describe('/en/ · areas')` y quita el import de `proyectosDe` y `esteSitioEn`), `tests/data.test.ts` si algo deja de compilar
- Modify: `SPEC.md:39` (la línea de las seis áreas)

**Interfaces:**
- Produces: `export const lenguajes: string[] = ['TypeScript', 'SQL', 'Python']` en `site.ts`; `oficios[i].tags` según la tabla de abajo; `t[lang].pro.ficha = { lenguajes, titulo }`, `t[lang].pro.oficiosLedeEnlace`.

**Datos (`oficios`, mismo orden de hoy):**

| sprite | tags | cert |
|---|---|---|
| capataz | `['Scrum', 'Kanban']` | se queda igual |
| maestro | `['Bun', 'Elysia', 'PostgreSQL', 'Drizzle', 'Redis', 'FastAPI']` | — |
| decorador | `['React', 'Ant Design', 'Astro', 'React Native']` | — |
| electricista | `['Docker', 'Cloudflare', 'GitHub Actions', 'Turborepo']` | — |
| doble | `['Playwright', 'Vitest', 'Lighthouse', 'Sentry']` | — |
| archivista | `[]` | — |

**Textos (`src/i18n.ts`, `pro`):**

| clave | es | en |
|---|---|---|
| `oficiosH2` | `Stack` | `Stack` |
| `oficiosLede` | `Con lo que construyo en el día a día. Qué usé en cada proyecto está en ` | `What I build with day to day. What I used on each project is in ` |
| `oficiosLedeEnlace` | `Experiencia` | `Experience` |
| `ficha` | `{ lenguajes: 'lenguajes', titulo: 'ficha técnica' }` | `{ lenguajes: 'languages', titulo: 'tech sheet' }` |
| `areas` | se borra | se borra |

**Marcado (`Oficios.astro`):** el kicker y el h2 quedan como hoy. La bajada es `<p class="seccion-lede">{oficiosLede}<a href="#proyectos">{oficiosLedeEnlace}</a>.</p>`. Después va `div.ficha` con:
- `div.ficha-cab`: dos celdas `p`, cada una con un rótulo `span.rot` y su valor. La primera dice «lenguajes» con `lenguajes.join(' · ')`. La segunda dice «ficha técnica» con «Bryan Marin».
- `ul.ficha-filas`: un `li.ficha-fila` por área con `tags.length > 0`. Cada fila lleva `<Sprite name={o.sprite} anim="idle" scale={2} />`, `h3.mono.area` con el área, `ul.herramientas` con un `li` por herramienta y, si hay certificado, `p.mono.cert`.

**Estilos (`areas.css`):** el cuadro de rótulo del boceto, con borde de 2px `var(--text)`, fondo `var(--panel)` y ancho máximo 820px. Las celdas se separan con `var(--line-2)`. Los rótulos van en `var(--muted)` mayúscula y el área en `var(--accent)`. Las herramientas van como chips con borde `var(--line-2)`, igual que `.stack li` de Experiencia. Desde 640 px, la fila es una grilla `56px 240px 1fr`. Por debajo de eso, el monigote y el área quedan arriba y las herramientas debajo, que hacen `flex-wrap`.

- [ ] **Step 1: Write the failing tests**

En `tests/pro.test.ts`, reemplazar todo `describe('/ · áreas', …)` por:

```ts
describe('/ · stack', () => {
  const filas = () => [...index.querySelectorAll('#oficios .ficha-fila')];
  const conHerramientas = oficios.filter((o) => o.tags.length > 0);
  it('título, bajada con enlace a Experiencia y sin pestañas', () => {
    expect(text(index.querySelector('#oficios h2'))).toBe('Stack');
    const lede = index.querySelector('#oficios .seccion-lede');
    expect(text(lede)).toBe('Con lo que construyo en el día a día. Qué usé en cada proyecto está en Experiencia.');
    expect(lede?.querySelector('a')?.getAttribute('href')).toBe('#proyectos');
    expect(index.querySelectorAll('#oficios input[type="radio"]').length).toBe(0);
    expect(index.querySelector('#oficios [role="radiogroup"]')).toBeNull();
  });
  it('cabecera con lenguajes y ficha técnica', () => {
    const cab = text(index.querySelector('#oficios .ficha-cab'));
    expect(cab).toContain('TypeScript · SQL · Python');
    expect(cab).toContain('ficha técnica');
    expect(cab).toContain('Bryan Marin');
  });
  it('5 filas, cada una con su monigote, su área y sus herramientas en orden', () => {
    expect(filas().length).toBe(5);
    expect(filas().map((f) => text(f.querySelector('h3')))).toEqual(['Planificación y método', 'Backend y datos', 'Frontend y diseño', 'Infraestructura y despliegue', 'Calidad y seguridad']);
    filas().forEach((f, i) => {
      expect(f.querySelector('.spr')?.getAttribute('style')).toContain(`url(/sprites/${conHerramientas[i].sprite}.png)`);
      expect([...f.querySelectorAll('.herramientas li')].map(text)).toEqual(conHerramientas[i].tags);
    });
    expect(text(index.querySelector('#oficios'))).not.toContain('Documentación y conocimiento');
  });
  it('sin conteos de uso', () => {
    expect(index.querySelectorAll('#oficios .n, #oficios .donde').length).toBe(0);
  });
  it('el certificado queda en Planificación, sin datos personales', () => {
    expect(text(filas()[0].querySelector('.cert'))).toBe('Programa de especialización en Metodologías Ágiles · IED Stratton · 120 h · 19/20');
    expect(filas().slice(1).some((f) => text(f)?.includes('IED Stratton'))).toBe(false);
    expect(indexHtml).not.toMatch(/72539291/);
  });
});
```

En `tests/en.test.ts`, reemplazar `describe('/en/ · areas', …)` por un test con el mismo esqueleto que compruebe:
- el h2 «Stack»;
- la bajada exacta `What I build with day to day. What I used on each project is in Experience.`, con su enlace a `#proyectos`;
- en la cabecera, «languages» y «tech sheet», y que no aparezca «lenguajes» ni «ficha técnica»;
- 5 `h3` iguales a `oficiosEn.filter((o) => o.tags.length > 0).map((o) => o.area)`;
- el certificado en inglés en la primera fila.

Quitar los imports de `proyectosDe` y `esteSitioEn`. Si el test de `en.test.ts` que hoy compara `#oficios h3` con todos los `oficiosEn` (cerca de la línea 139) sigue ahí, cambiarlo a los 5 que tienen herramientas.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/pro.test.ts tests/en.test.ts`
Expected: FAIL in `/ · stack` and `/en/ · stack` (h2 «Herramientas por área», 6 radios).

- [ ] **Step 3: Implement**

Pasos:
1. Datos, textos y marcado según las tablas de arriba.
2. Borrar `src/lib/uso.ts` y `tests/uso.test.ts`.
3. Quitar `esteSitio`, `esteSitioEn` y la clave `esteSitio` de `contenido()`.
4. Reescribir `areas.css` y cambiar su comentario de cabecera para que apunte al spec nuevo.
5. En `SPEC.md:39`, reemplazar la línea de las seis áreas por esta: «Stack: una ficha técnica con los lenguajes y cinco áreas (planificación y método, backend y datos, frontend y diseño, infraestructura y despliegue, calidad y seguridad), cada una con su monigote y las herramientas de todos los días; el detalle por proyecto está en Experiencia. Documentación queda solo en el hero.»

- [ ] **Step 4: Run the full suite and the build**

Run: `npx vitest run && npm run build`
Expected: todos los tests en verde; el build termina en `Complete!` sin warnings nuevos.

- [ ] **Step 5: Commit**

```bash
git add -A src tests SPEC.md
git commit -m "feat: Stack como ficha técnica de cinco filas"
```

### Verificación final (controlador)

1. Captura de `#oficios` en `/` a 1440 px y a 375 px, y de `/en/` a 1440 px. A 375 px no debe haber scroll horizontal: `document.documentElement.scrollWidth <= 375`.
2. Lighthouse móvil, 3 corridas en `/` y `/en/` contra `npx astro preview --port 4322`. Se espera 100 en todo y CLS 0.
3. Skill `antes-de-entregar` (chequeo de landing), sin ninguna «falla».
