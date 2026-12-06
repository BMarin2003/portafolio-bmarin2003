# Experiencia — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rehacer la sección 01 de `/` y `/en/`. Pasa a llamarse «Experiencia», tiene dos proyectos destacados (MaqinPro y Corall-ERP) y debajo «Otros proyectos». Cada uno lleva su etiqueta de origen, lo que construí, un edificio con un piso por módulo, cartel de obra y escenas animadas solo con CSS.

**Architecture:** Los datos pasan de `CorallProject` y `corall` a `Proyecto` y `proyectos`, con origen, rol, la lista «lo que construí», hitos y marca. `Proyectos.astro` dibuja los destacados y la lista; las escenas, el edificio y la grúa son componentes decorativos en `src/components/pro/obra/`. El movimiento es CSS: en bucle con `steps()` para las escenas y ligado al scroll para edificios y grúa.

**Tech Stack:** Astro 7 (`astro:assets`), CSS, Vitest + happy-dom + Astro Container.

**Spec:** `docs/superpowers/specs/2026-12-05-experiencia-design.md`. Boceto: lienzo «Portafolio · 3 bocetos», `ExpD.dc.html`; el controlador deja una copia en la carpeta del plan.

## Global Constraints

- **Contenido:** los textos en español son los de la sección «Contenido aprobado» del diseño, al pie de la letra, y nada se inventa. El inglés va en `src/data/site.en.ts` e `src/i18n.ts`, en el tono de los textos en inglés que ya existen. En inglés, las cifras llevan separador de miles en coma («2,349»).
- **Sin protagonismo de la IA:** el rol de MaqinPro es «DESARROLLADOR ÚNICO» y ningún texto nombra herramientas de IA.
- **Nada de CorAll en código, repos ni capturas.** Los logos son decorativos (`alt=""`).
- **`/` sin JavaScript nuevo:** hasta 2 `<script` sin contar el JSON-LD, y sin pixi.
- **Animación:**
  - se animan solo `opacity`, `transform`, `filter` y `background-position`;
  - lo ligado al scroll va dentro de `@supports (animation-timeline: view())` y `@media (prefers-reduced-motion: no-preference)`, solo con longhands (el minificador mete `animation-timeline` en el shorthand y Chrome lo descarta);
  - sin soporte de scroll o con movimiento reducido, el estado base es el final: edificios armados y escenas en su primer cuadro;
  - las escenas se pausan con el puntero encima.
- **Accesibilidad:**
  - `section#proyectos` con `aria-labelledby` y su `h2` «Experiencia» / «Experience»;
  - cada destacado es un `article` con `h3`;
  - «Otros proyectos» es un `h3`, y cada fila un `<details>` con su `summary`;
  - escenas, edificios, grúa y logos son decorativos (`aria-hidden="true"` o `alt=""`), sin nada enfocable adentro.
- **Contraste AA (4,5:1)** de todo texto sobre los colores de cada app, medido en `tests/contraste.test.ts`.
- **Celular (375 px):** sin scroll horizontal.
- **Lighthouse móvil de `/` y `/en/`:** 100 en rendimiento, accesibilidad y SEO; CLS 0.
- **Puerto:** nunca el 4321 para servidores de agentes; usar `astro preview --port 4322`.

## Review Focus

1. **Sin `animation-timeline` (Firefox, Safari):** los edificios se ven armados y la grúa quieta; nada queda invisible.
2. **Movimiento reducido:** nada se mueve y las escenas quedan legibles en su primer cuadro.
3. **Sin JavaScript:** las filas de «Otros proyectos» se abren igual, porque son `<details>` nativos.
4. **375 px:** los destacados quedan en una columna y nadie desborda; el cartel y la escena van debajo del texto.
5. **Teclado:** el Tab recorre los `summary` y los enlaces de personas; nada decorativo recibe foco y el foco se ve.

---

### Task 1: Los datos de Experiencia

**Files:**
- Create: `src/assets/marcas/maqinpro.png`, `src/assets/marcas/corall.png`, `src/assets/marcas/comphill.png`. Se copian de `C:/Users/bryan/AppData/Local/Temp/claude/f48863e5106bec49/3a1c31c4-a889-4306-a5bc-e2eeceb65887/scratchpad/logos/`: `maqinpro.png`, `corall-blanco.png` y `comphill-texto-blanco.png`, reducidos con sharp a 320 px de ancho.
- Modify: `src/data/site.ts`, `src/data/site.en.ts`, `src/i18n.ts` (`contenido`: `corall` → `proyectos`), `src/components/pro/Oficios.astro` (fuentes), `src/components/pro/Proyectos.astro` (solo lo mínimo para que compile y siga funcionando con los datos nuevos; la Task 2 lo rehace).
- Test: `tests/data.test.ts`, `tests/en.test.ts`, `tests/pro.test.ts` (solo lo que fija nombres o campos viejos).

**Interfaces:**
- Produces, en `src/data/site.ts`:

```ts
export type Origen = { tipo: 'empresa' | 'curso'; nombre: string }; // 'CorAll D&R' · 'UPAO · Internet de las cosas'
export type Marca = { fondo: string; acento: string; textoAcento: string; logo: ImageMetadata };
export type Hito = { cifra: string; texto: string };
export type Proyecto = {
  name: string; sprite: string; rol: string; origen: Origen; destacado?: true;
  cliente?: string; resumen: string; did: string; challenge?: string;
  construi: string[]; hitos?: Hito[]; marca?: Marca;
  people: People; desde: string; hasta?: string; stack: string[];
};
export const proyectos: Proyecto[]; // en este orden: MaqinPro, Corall-ERP, Comphill, Totem Multimedia, CCAE, Control de asistencia IoT, Reconocimiento facial
```

- En `src/data/site.en.ts`, `proyectosEn: Proyecto[]` reemplaza `rol`, `cliente`, `resumen`, `did`, `challenge`, `construi`, `hitos` y `origen.nombre`. El resto sale de `site.ts`.
- Se quitan `CorallProject`, `corall`, `corallEn` y el campo `commits`.
- Las marcas son las del diseño: MaqinPro `{ fondo: '#1a1a1a', acento: '#fcba34', textoAcento: '#fcba34' }`, Corall-ERP `{ fondo: '#b11820', acento: '#534437', textoAcento: '#ffd0d1' }` y Comphill `{ fondo: '#251f5b', acento: '#44ab52', textoAcento: '#44ab52' }`.
- Los datos que no aparecen en «Contenido aprobado» salen de lo que ya está en el sitio:
  - `cliente`: MaqinPro «Maqinpro», Corall-ERP «CorAll (uso interno)» y Comphill «Mercado Mayorista Pesquero COMPHILL».
  - **Proyectos de la UPAO:** `sprite` 'doble' (IoT) y 'archivista' (facial). `people` con `companeros` (`[p('Hugo Márquez Diestra')]` en el IoT, vacío en el facial), sin supervisores ni gerentes. Sin `challenge`.
  - **Totem:** `construi: []`.
  - **`did` de MaqinPro:** reescrito sin «desde la mitad del proyecto es mi responsabilidad». Conserva la descripción y «con el apoyo de Luis Hume en el portal del cliente», y su `people` no cambia.
- `Oficios.astro`: las fuentes de uso pasan a ser `[...proyectos, esteSitio]`.
- `t[lang].pro.areas.numero`:
  - es: «El número: en cuántos proyectos (de Experiencia y este sitio) la usé.»
  - en: «The number: how many projects (in Experience and this site) I used it on.»

- [ ] **Step 1: Write the failing tests** en `tests/data.test.ts`, reemplazando los bloques de `corall`:
  - el orden: `proyectos.map((p) => p.name)` es `['MaqinPro', 'Corall-ERP', 'Comphill', 'Totem Multimedia', 'CCAE', 'Control de asistencia IoT', 'Reconocimiento facial']`;
  - los destacados: `proyectos.filter((p) => p.destacado).map((p) => p.name)` es `['MaqinPro', 'Corall-ERP']`;
  - los roles en orden: `['DESARROLLADOR ÚNICO', 'DESARROLLADOR · LEVANTAMIENTO DE PROCESOS', 'CIERRE DE PROYECTO', 'DESARROLLADOR', 'DISEÑO DE UI', 'APP ADMINISTRATIVA', 'API Y MODELO']`;
  - el origen: los 5 primeros tienen `{ tipo: 'empresa', nombre: 'CorAll D&R' }`; el IoT, `{ tipo: 'curso', nombre: 'UPAO · Internet de las cosas' }`; el facial, `{ tipo: 'curso', nombre: 'UPAO · Percepción computacional' }`;
  - la cantidad de ítems de `construi`, en orden: `[6, 4, 5, 0, 1, 4, 3]`. CCAE tiene uno: «Diseño de un par de interfaces de su extranet.»;
  - MaqinPro tiene 4 hitos: `['636', '42', '2 349', '51']`;
  - solo los 3 primeros tienen `marca`, cada una con `logo`;
  - ningún proyecto tiene la clave `commits`;
  - ningún texto de `proyectos` contiene `/Claude|IA\b|inteligencia artificial/`;
  - períodos: IoT `2025-11` a `2025-12`; facial `2025-06` a `2025-06`; los de CorAll, los que ya tienen.
- [ ] **Step 2: Update `tests/en.test.ts`:**
  - `proyectosEn` tiene el mismo largo y orden que `proyectos` y conserva `name`, `sprite`, `people`, `stack`, `desde`, `hasta` y `marca`;
  - cada `construi` en inglés tiene el mismo largo que en español;
  - los hitos en inglés son `['636', '42', '2,349', '51']`.
- [ ] **Step 3: Run** `npx vitest run tests/data.test.ts tests/en.test.ts` → FAIL.
- [ ] **Step 4: Implement** los datos, las marcas y los logos, y adapta `Proyectos.astro` lo justo para compilar: muestra `p.rol`, sin `.commits`, con el orden de los datos.
- [ ] **Step 5: Run** `npx vitest run` y `npm run build` → PASS. Ajusta en `tests/pro.test.ts` solo lo que fijaba nombres o campos viejos, por ejemplo el texto «En proyectos: …» del panel de áreas con la lista nueva.
- [ ] **Step 6: Commit** `feat: datos de Experiencia con origen, módulos y marca`

### Task 2: La sección Experiencia

**Files:**
- Modify: `src/components/pro/Proyectos.astro`, `src/styles/proyectos.css` (reescrito), `src/i18n.ts`
- Create: `src/components/pro/obra/Edificio.astro`, `src/components/pro/obra/Cartel.astro`
- Test: `tests/pro.test.ts`, `tests/en.test.ts`, `tests/contraste.test.ts`

**Interfaces:**
- Consumes: Task 1 (`proyectos` / `proyectosEn`, `Proyecto`, `Marca`).
- Produces:
  - `Edificio.astro` con props `{ pisos: number; tamano: 'grande' | 'chico'; luz?: string }`: un `div.edificio[aria-hidden="true"]` con `pisos` elementos `.piso` y un `.techo`. Si `pisos === 0`, dibuja 2 pisos punteados (`.edificio.sin-dato`).
  - `Cartel.astro` con props `{ filas: [string, string][]; marca?: Marca }`: un `dl.cartel` con un `dt` y un `dd` por fila.
  - Cada destacado tiene un `div.escena[data-escena="<name>"][aria-hidden="true"]` vacío, que llena la Task 3.
- Textos en `t[lang].pro`:

| clave | es | en |
|---|---|---|
| `nav.proyectos` | experiencia | experience |
| `proyectosH2` | Experiencia | Experience |
| `proyectosLede` | Siete proyectos: cinco en CorAll D&R y dos de cursos de la UPAO. Primero, los dos en los que más diseñé, decidí la arquitectura y definí los flujos. | Seven projects: five at CorAll D&R and two from UPAO courses. First, the two where I did the most design, architecture and workflow decisions. |
| `construi` | Lo que construí | What I built |
| `otrosH3` | Otros proyectos | Other projects |
| `otrosLede` | Encargos más acotados en CorAll D&R y proyectos de cursos de la UPAO. | Smaller assignments at CorAll D&R and UPAO course projects. |
| `cartel` | `{ cliente: 'Cliente', origen: 'Origen', periodo: 'Período', rol: 'Rol', equipo: 'Equipo' }` | `{ cliente: 'Client', origen: 'Origin', periodo: 'Period', rol: 'Role', equipo: 'Team' }` |

  - Se quitan `commits`; `proyectosKicker`, `detalle` y `reto` se quedan.
  - El `Rol` del cartel lleva el rol escrito en minúsculas (`rol.toLowerCase()` con la primera letra en mayúscula). El `Equipo` usa los nombres de `people.companeros` unidos con « · ».

- [ ] **Step 1: Write the failing tests** en `tests/pro.test.ts` (sección `/ · proyectos`, reescrita), con equivalentes en inglés en `tests/en.test.ts`:
  - `#proyectos h2` es «Experiencia», y la bajada es el texto de la tabla;
  - hay 2 `#proyectos article.destacado`, con `h3` «MaqinPro» y «Corall-ERP», en ese orden;
  - cada destacado:
    - muestra su rol, su resumen, un `li` por ítem de `construi`, su stack, «El reto:», su cartel (`dl.cartel` con las filas Cliente, Origen, Período, Rol y Equipo) y un `.edificio` con tantos `.piso` como ítems de `construi`;
    - tiene un `img` de su logo con `alt=""`;
  - MaqinPro muestra sus 4 hitos;
  - hay un `h3` «Otros proyectos» y 5 `#proyectos details.fila`, en orden: Comphill, Totem Multimedia, CCAE, Control de asistencia IoT, Reconocimiento facial;
  - cada fila tiene en su `summary` la etiqueta de origen (`.origen`, con la clase `upao` en los dos de la UPAO) y su nombre;
  - adentro de cada fila van `construi` (si tiene), stack, `People` y «El reto» (si tiene);
  - el edificio de Totem tiene la clase `sin-dato`;
  - todo `.edificio`, `.escena` y `.grua` tiene `aria-hidden="true"` y no contiene `a, button, input, [tabindex]`;
  - no aparecen «commits» ni `.caminante`, `.linea` o `.recorrido`;
  - el nav enlaza `#proyectos` con el texto «experiencia».
- [ ] **Step 2:** En `tests/contraste.test.ts`, suma los pares, leídos de `proyectos` (no copiados):
  - `#F2F2F2` sobre cada `marca.fondo`;
  - `marca.textoAcento` sobre `#161b23`, el fondo del bloque, solo para MaqinPro y Comphill, porque en Corall-ERP el texto del rol va en `#ffd0d1`;
  - `textoAcento` de Corall-ERP sobre su `fondo`;
  - `#9CC6E0` sobre `--bg` y `--panel` para la etiqueta UPAO.
  - Si un par no llega a 4,5:1, ajusta el uso del color: por ejemplo, el acento solo en bordes, nunca bajar el umbral.
- [ ] **Step 3: Run** `npx vitest run tests/pro.test.ts tests/en.test.ts tests/contraste.test.ts` → FAIL.
- [ ] **Step 4: Implement** la sección con la estructura del boceto `ExpD.dc.html`:
  - franja con la marca, cuerpo en 2 columnas a ≥ 1000 px y 1 columna debajo;
  - los colores de cada app entran como variables CSS desde `marca` (`--marca`, `--acento`, `--acento-texto`).
  - Sin animaciones todavía.
- [ ] **Step 5: Run** `npx vitest run` y `npm run build` → PASS; `dist/index.html` con hasta 2 `<script` sin contar el JSON-LD.
- [ ] **Step 6: Commit** `feat: Experiencia con destacados y otros proyectos`

### Task 3: Las obras se mueven

**Files:**
- Create: `src/components/pro/obra/EscenaMaqinpro.astro`, `EscenaCorall.astro`, `EscenaComphill.astro`, `Grua.astro`
- Modify: `src/components/pro/Proyectos.astro` (cada destacado pone su escena dentro de su `.escena`; Comphill, adentro de su fila), `src/styles/proyectos.css`
- Test: `tests/pro.test.ts`

**Interfaces:**
- Consumes: Task 2 (`.escena[data-escena]`, `.edificio .piso`, variables `--marca`, `--acento`).
- `Sprite.astro` con props `name`, `anim`, `scale`, `paused`, `class`, `style`. Sprites disponibles: capataz, maestro, decorador, electricista, doble, archivista (`idle`, `walk`, `action`) y bryan.

- [ ] **Step 1: Write the failing tests** en `tests/pro.test.ts`:
  - la escena de MaqinPro tiene 4 `.etapa`, con los rótulos «recepción», «cotización», «aprueba (QR)» y «garantía»;
  - la de Corall-ERP tiene una `.boleta` con 6 líneas: Sueldo; Bonos y comisiones; Horas extra; AFP: aporte · prima · comisión; Renta de 5.ª; Neto. También un `.expediente`;
  - la de Comphill, adentro de su `details`, tiene `.balanza`, `.camion`, `.garita` y `.barras`;
  - hay una `.grua[aria-hidden="true"]` en el encabezado de la sección;
  - en inglés, los rótulos van traducidos: «intake», «quote», «approves (QR)», «warranty»; Salary; Bonuses and commissions; Overtime; Pension (AFP): contribution · premium · fee; 5th-category income tax; Net.
- [ ] **Step 2: Run** `npx vitest run tests/pro.test.ts tests/en.test.ts` → FAIL.
- [ ] **Step 3: Implement** según el boceto `ExpD.dc.html` y las Global Constraints:
  - escenas en bucle con `steps()`, pausadas con `:hover`;
  - los pisos bajan uno tras otro al entrar el edificio en pantalla (`view()`), y la grúa mueve su carro ligada al scroll de la sección;
  - con la fila abierta (`details[open]`), las ventanas del edificio chico se encienden;
  - con movimiento reducido o sin soporte de scroll, todo queda quieto y armado.
- [ ] **Step 4: Run** `npx vitest run` y `npm run build` → PASS.
- [ ] **Step 5: Check in the browser** (`npm run build`, después `npx astro preview --port 4322`) y guarda capturas en la carpeta del plan:
  - 1440 completo;
  - 375 completo, con `document.documentElement.scrollWidth <= 375`;
  - `/en/`;
  - movimiento reducido (`--force-prefers-reduced-motion`);
  - el foco con teclado en un `summary`.
  - Detén el servidor al terminar.
- [ ] **Step 6: Commit** `feat: las obras de Experiencia se mueven`

### Task 4: Verificación (controlador)

- [ ] Lighthouse móvil 3 veces en `/` y `/en/`: 100 en rendimiento, accesibilidad y SEO; CLS 0.
- [ ] `node ~/.claude/skills/antes-de-entregar/scripts/landing.mjs . feat/experiencia src` sin «falla».
