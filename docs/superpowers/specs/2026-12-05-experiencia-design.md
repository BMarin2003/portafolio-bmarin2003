# Experiencia: destacados y otros proyectos

Fecha: 2026-12-05 · Rama: `feat/experiencia` · Boceto aprobado: lienzo «Portafolio · 3 bocetos», artboard `ExpD.dc.html` («Experiencia v2 · destacados y otros»). El primer boceto (`ExpC.dc.html`) queda como antecedente.

## Para qué

La sección 01 de `/` y `/en/` es lo primero que un reclutador lee después del hero. Hoy tiene cuatro problemas:

- se llama «Proyectos en CorAll D&R», así que gira alrededor de la empresa;
- es una línea de tiempo ordenada por fecha, que pone primero a Comphill, un aporte acotado;
- muestra «N commits míos» como si fuera un logro;
- al abrir un proyecto solo aparece más texto.

Bryan quiere:

- que lo más relevante vaya primero: MaqinPro y Corall-ERP, donde además del código diseñó, decidió la arquitectura y definió los flujos;
- que el origen de cada proyecto sea un dato;
- sumar dos proyectos de cursos de la UPAO;
- que la sección se vea viva, con animaciones de construcción y los colores de cada app.

## Objetivos

- **Título «Experiencia»** (en inglés, «Experience»), con el kicker `01 · EXPERIENCIA` y la bajada aprobada: «Siete proyectos: cinco en CorAll D&R y dos de cursos de la UPAO. Primero, los dos en los que más diseñé, decidí la arquitectura y definí los flujos.»
- **Dos destacados, sin ninguna etiqueta de «bandera»**, en este orden: MaqinPro y Corall-ERP. Cada uno es un bloque grande, siempre abierto, con:
  - una franja con los colores y el logo de su app, y el período y el origen;
  - el rol, el nombre, el resumen y la lista «lo que construí» (un ítem por módulo o decisión de arquitectura);
  - el stack y «El reto»;
  - una escena animada de su flujo principal, el cartel de obra y un edificio con un piso por módulo.
  - MaqinPro suma sus hitos como cifras.
- **«Otros proyectos»**, en una lista compacta, en este orden: Comphill, Totem Multimedia, CCAE, Control de asistencia IoT y Reconocimiento facial. Cada fila muestra:
  - la etiqueta de origen y el período con el rol;
  - el nombre, el resumen y un edificio chico;
  - al abrir (`<details>`), «lo que construí», el stack, «qué hice y con quién» y, donde la haya, su escena.
- **Etiqueta de origen por proyecto:**
  - «CorAll D&R» en gris;
  - «UPAO · <curso>» en azul: «UPAO · Internet de las cosas» y «UPAO · Percepción computacional».
- **Un piso por módulo:** el edificio de cada proyecto tiene tantos pisos como ítems tiene su lista «lo que construí». Se arma al entrar en pantalla (las piezas bajan, ligado al scroll) y se enciende al abrir la fila.
- **La grúa de la portada** baja piezas en el encabezado de la sección, ligada al scroll.
- **Escenas por función, con los colores de cada app:**
  - **MaqinPro** (negro `#1a1a1a`, ámbar `#fcba34`): un equipo avanza por recepción, cotización por bloques, aprobación por QR y garantía.
  - **Corall-ERP** (rojo `#b11820`, marrón `#534437`): una boleta que se arma línea por línea y un expediente que se llena pestaña por pestaña.
  - **Comphill** (índigo `#251f5b`, verde `#44ab52`): el camión entra a la balanza, la garita lee el QR y suben las barras del panel.
  - Totem, CCAE y los dos de la UPAO llevan tono neutro y no tienen escena en esta versión.
- **Se van:** la línea de tiempo, el caminante y «N commits míos».

## Anti-objetivos

- **Sin protagonismo de la IA en el texto.** El rol de MaqinPro es «Desarrollador único», sin nombrar herramientas. Los monigotes de las escenas sí pueden estar, como decoración.
- **Nada de CorAll en código, repos ni capturas.** Las escenas se dibujan con CSS y sprites. Los logos son solo decoración (`alt=""`).
- **Nada inventado.** Todo texto sale de los PRs de Bryan, del vault («Banco de logros», notas de cada proyecto) o de lo que Bryan escribió. Las cifras se escriben tal como están en el Banco de logros.
- **No entran:** Agrotrack, la tesis DM-IA, las landings freelance ni el Trello Clone (ver la memoria `portfolio-content-rules`).

## Contenido aprobado

**MaqinPro** · CorAll D&R · ago 2026 – hoy · Desarrollador único
- **Resumen:** «ERP y portal de clientes para Maqinpro, empresa de maquinaria industrial y profesional: del ingreso de un equipo al taller hasta su garantía, con ventas, facturación electrónica e inventario.»
- **Hitos:** 636 PR integrados · 42 releases a producción · 2 349 pruebas automáticas · 51 requisitos del TDR cubiertos.
- **Lo que construí:**
  - Servicio técnico: recepción, orden, reparación, cotización por bloques y garantías.
  - Ventas: oportunidades, cotizaciones, clientes y panel comercial.
  - Facturación electrónica con SUNAT y detracción.
  - Compras e inventario.
  - Portal de clientes: entran con el QR de su ticket, aprueban cotizaciones y ven sus documentos.
  - Arquitectura: sesión con token corto y renovación rotativa, el portal como app aparte y pruebas SQL de la lógica de negocio.
- **Stack:** React, Ant Design, Bun, Elysia, PostgreSQL, Drizzle, Redis, Playwright.
- **El reto:** el de hoy, sin cambios.

**Corall-ERP** · CorAll D&R · abr 2026 – hoy · Desarrollador · levantamiento de procesos
- **Resumen:** «El sistema con el que CorAll gestiona su propio trabajo. Antes de programar, conversé con cada área para levantar sus procesos y convertirlos en módulos.»
- **Lo que construí:**
  - Arquitectura de la intranet: reorganicé los módulos por dominio (administración, operaciones, ventas, experiencia y ajustes).
  - RR. HH.: el expediente del empleado (datos, contratos, historial, estudios, activos y onboarding) y el módulo de reclutamiento.
  - Planillas: motor de nómina con comisiones, bonos y horas extra; boleta con conceptos SUNAT, renta de 5.ª categoría, desglose de AFP y exportación PLAME.
  - Contabilidad: gastos y caja chica en un solo flujo.
- **Stack:** React, Ant Design, Bun, Elysia, PostgreSQL, Drizzle.
- **El reto:** el de hoy.

**Comphill** · CorAll D&R · sep – oct 2026 · cierre de proyecto
- **Resumen:** «Sistema de operaciones del Mercado Mayorista Pesquero COMPHILL. Con Luis Mostacero terminamos los módulos pendientes de un sistema que había construido en su mayoría Cristian Ventura.»
- **Lo que construí:**
  - Panel operativo con datos reales y reportes de transporte, calidad, almacenes y puestos.
  - Auditoría de cambios migrada a triggers de la base de datos.
  - Pruebas end-to-end de todos los módulos, con los errores que aparecieron en el camino.
  - Celular y tableta: escaneo de QR con la cámara y un QR por equipo.
  - Garita y balanza; los montos de cobros, ocultos para los roles operativos.
- **Stack:** el de hoy. **El reto:** el de hoy.

**Totem Multimedia** y **CCAE**: los textos de hoy. Mientras Bryan no diga qué construyó en Totem, su lista «lo que construí» queda vacía y su edificio sale punteado.

**Control de asistencia IoT** · UPAO · Internet de las cosas · nov – dic 2025
- **Resumen:** «App administrativa de un sistema de asistencia: trabajadores, huella con un ESP32 y tarjetas RFID.»
- **Lo que construí:** alta, edición y baja de trabajadores · registro de huella en el ESP32 vía la API · asignación de tarjetas RFID · reportes.
- **Stack:** React Native, Expo, TypeScript, Firebase, ESP32.
- **Equipo:** Hugo Márquez Diestra.

**Reconocimiento facial** · UPAO · Percepción computacional · jun 2025
- **Resumen:** «API que registra personas con su foto y las reconoce: detección con OpenCV, rasgos LBP y vecino más cercano, con las fotos en S3.»
- **Lo que construí:** registro de personas con foto · detección (Haar) y rasgos LBP · reconocimiento con KNN.
- **Stack:** Python, FastAPI, OpenCV, scikit-learn, S3.

**Inglés:** cada texto con su par en `src/data/site.en.ts` e `src/i18n.ts`, en el tono de los textos en inglés que ya existen.

## Restricciones

- **Sin JavaScript nuevo en `/`**: siguen 2 `<script` y sin pixi. Las animaciones son CSS:
  - las ligadas al scroll (edificios, grúa) van dentro de `@supports (animation-timeline: view())` y `@media (prefers-reduced-motion: no-preference)`, solo con longhands (el minificador mete `animation-timeline` en el shorthand y Chrome lo descarta);
  - las escenas corren en bucle con `steps()` y se pausan con el puntero encima (WCAG 2.2.2);
  - se animan solo `opacity`, `transform`, `filter` y `background-position`;
  - sin soporte de scroll o con movimiento reducido, el estado base es el final: edificios armados y escenas en su primer cuadro.
- **Logos:** van en `src/assets/marcas/` a 320 px de ancho como máximo, y entran con `astro:assets`.
- **Contraste AA** de todo texto sobre los colores de cada app, sumado a `tests/contraste.test.ts`. En la etiqueta del cartel sobre el rojo de Corall se usa un tono claro, no el marrón.
- **Accesibilidad:**
  - la sección conserva `aria-labelledby`, con el `h2` «Experiencia»;
  - cada destacado es un `article` con `h3`;
  - «Otros proyectos» es un `h3` y cada fila un `<details>` con su `summary`;
  - escenas, edificios, grúa y logos van `aria-hidden` o con `alt=""`;
  - nada enfocable dentro de lo decorativo.
- **Celular (375 px):** sin scroll horizontal; en los destacados, la escena y el cartel quedan debajo del texto.
- **Datos:**
  - el tipo `CorallProject` pasa a describir cualquier proyecto con `origen` (empresa o curso), `destacado`, `construi: string[]`, `hitos?` y `marca?` (colores y logo);
  - se quita `commits`;
  - los 2 proyectos de la UPAO entran en el mismo arreglo.
- **Stack por área** (`src/lib/uso.ts`): cuenta todos los proyectos de Experiencia más «Este sitio». La nota «El número: en cuántos proyectos (de CorAll y este sitio) la usé.» pasa a «…(de Experiencia y este sitio)…», con su par en inglés.
- **Lighthouse móvil de `/` y `/en/`:** 100 en rendimiento, accesibilidad y SEO; CLS 0.

## Enfoques considerados

- **A · Lista sobria** (descartada): una fila por proyecto que se abre en su lugar. Muy legible, pero sin construcción.
- **B · Obras en una grilla** (descartada): un lote por proyecto. Más espectáculo, menos legible para escanear.
- **C · Lista con edificio al costado** (elegida). En su versión 2:
  - los dos más relevantes van primero y grandes, sin etiqueta;
  - el resto, en una lista compacta;
  - las cuatro ideas: un piso por módulo, cartel de obra, escena del momento real de uso y la grúa.

## Detalles resueltos en la revisión (decisiones de Claude)

- **Archivos:**
  - los logos ya están bajados (Maqinpro `logo.png`, CorAll `logo-corall-blanco.png` y Comphill `logo-texto-blanco.png`, las versiones para fondo oscuro); el plan los copia a `src/assets/marcas/`;
  - Corall-ERP sí lleva logo, el de CorAll;
  - el boceto `ExpD.dc.html` se copia a la carpeta del plan para quien construye.
- **Rol:** el campo `area` pasa a ser `rol`, en mayúsculas como hoy:
  - MaqinPro «DESARROLLADOR ÚNICO»;
  - Corall-ERP «DESARROLLADOR · LEVANTAMIENTO DE PROCESOS»;
  - Comphill «CIERRE DE PROYECTO»;
  - Totem «DESARROLLADOR» y CCAE «DISEÑO DE UI»;
  - Control de asistencia «APP ADMINISTRATIVA» y Reconocimiento facial «API Y MODELO».
- **Personas:**
  - en los destacados, el equipo va en el cartel de obra. En MaqinPro, por decisión de Bryan, va el equipo de hoy: sus 4 compañeros y Luis Hume en el portal, junto al rol «Desarrollador único». El `did` de MaqinPro deja de decir «desde la mitad del proyecto es mi responsabilidad»;
  - en «Otros proyectos», «qué hice y con quién» sigue como hoy (`People`);
  - los proyectos de la UPAO usan `companeros` (Hugo Márquez Diestra en el de IoT) y quedan sin supervisores ni gerentes;
  - el reconocimiento facial va sin equipo hasta que Bryan lo confirme.
- **Stack por área:** no se agregan herramientas nuevas a las áreas. `uso.ts` cuenta solo las que ya están en los `tags`, así que React Native, FastAPI y las demás herramientas de la UPAO aparecen en su proyecto pero no suman en «Stack». Se agregan cuando Bryan lo pida.
- **Cifras en inglés** con separador de miles en coma («2,349»).
- **Colores neutros:**
  - etiqueta UPAO: borde `#3F6E8A`, texto `#9CC6E0`;
  - etiqueta CorAll: borde `--line-2`, texto `--text-2`;
  - los pares van al test de contraste.

## Pendiente de Bryan (no bloquea el plan)

- **Permiso de los logos de Maqinpro y Comphill:** son de clientes. Hasta que lo confirme, el plan los usa y el merge espera su OK.
- **Qué construyó en Totem:** hasta entonces, su edificio va punteado.
- **Si el reconocimiento facial fue en equipo.**

## Queda al criterio de quien construye

- El dibujo exacto de cada escena, siguiendo el boceto.
- El tamaño de los edificios y su animación de llegada.
- Cómo se reparten los componentes, aunque `Proyectos.astro` puede seguir siendo la entrada de la sección.
