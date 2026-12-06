import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import Index from '../src/pages/index.astro';
import Casa from '../src/pages/casa.astro';
import { comoTrabajo, esteSitio, oficios, proyectos } from '../src/data/site';
import { peopleGroups } from '../src/lib/text';
import { periodo } from '../src/lib/periodo';
import { proyectosDe } from '../src/lib/uso';

const parse = (html: string) => {
  const win = new Window();
  win.document.body.innerHTML = html;
  return win.document as unknown as Document;
};
const text = (el: Element | null | undefined) => el?.textContent?.replace(/\s+/g, ' ').trim();

let indexHtml: string;
let casaHtml: string;
let index: Document;
let casa: Document;

beforeAll(async () => {
  const container = await AstroContainer.create({ astroConfig: { site: 'https://example.com' } as never });
  indexHtml = await container.renderToString(Index, { request: new Request('https://example.com/') });
  casaHtml = await container.renderToString(Casa, { request: new Request('https://example.com/casa') });
  index = parse(indexHtml);
  casa = parse(casaHtml);
});

describe('/ · proyectos', () => {
  const sec = () => index.querySelector('#proyectos')!;
  const destacados = () => [...index.querySelectorAll('#proyectos article.destacado')];
  const filas = () => [...index.querySelectorAll('#proyectos details.fila')];
  const dest = proyectos.filter((p) => p.destacado);
  const otros = proyectos.filter((p) => !p.destacado);
  const frase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

  it('se llama Experiencia y lleva su bajada', () => {
    const h2 = sec().querySelector('h2');
    expect(text(h2)).toBe('Experiencia');
    expect(sec().getAttribute('aria-labelledby')).toBe(h2?.id);
    expect(text(index.querySelector('#proyectos > p.seccion-lede'))).toBe('Siete proyectos: cinco en CorAll D&R y dos de cursos de la UPAO. Primero, los dos en los que más diseñé, decidí la arquitectura y definí los flujos.');
  });
  it('dos destacados, MaqinPro y Corall-ERP, en ese orden', () => {
    expect(destacados().map((a) => text(a.querySelector('h3')))).toEqual(['MaqinPro', 'Corall-ERP']);
    expect(dest.map((p) => p.name)).toEqual(['MaqinPro', 'Corall-ERP']);
  });
  it('cada destacado: rol, resumen, lo que construí, stack, reto, cartel, edificio y logo', () => {
    dest.forEach((p, i) => {
      const a = destacados()[i];
      expect(text(a.querySelector('.rol')), p.name).toBe(p.rol);
      expect(text(a.querySelector('.resumen')), p.name).toBe(p.resumen);
      expect(text(a.querySelector('.construi-h')), p.name).toBe('Lo que construí');
      expect([...a.querySelectorAll('ul.construi li')].map(text), p.name).toEqual(p.construi);
      expect([...a.querySelectorAll('.stack li')].map(text), p.name).toEqual(p.stack);
      expect(text(a.querySelector('[data-challenge]')), p.name).toBe(`El reto: ${p.challenge}`);
      const cartel = a.querySelector('dl.cartel');
      expect([...(cartel?.querySelectorAll('dt') ?? [])].map(text), p.name).toEqual(['Cliente', 'Origen', 'Período', 'Rol', 'Equipo', 'Supervisión', 'Gerencia']);
      expect([...(cartel?.querySelectorAll('dd') ?? [])].map(text), p.name).toEqual([
        p.cliente,
        p.origen.nombre,
        periodo(p.desde, p.hasta, 'es'),
        frase(p.rol),
        p.people.companeros.map((c) => c.name).join(' · '),
        p.people.supervisores.map((c) => c.name).join(' · '),
        p.people.gerentes.map((c) => c.name).join(' · '),
      ]);
      const cartelText = text(cartel);
      [...p.people.companeros, ...p.people.supervisores, ...p.people.gerentes].forEach((q) => expect(cartelText, `${p.name}: ${q.name}`).toContain(q.name));
      expect(a.querySelectorAll('.edificio .piso').length, p.name).toBe(p.construi.length);
      const img = a.querySelector('img');
      expect(img, p.name).not.toBeNull();
      expect(img?.getAttribute('alt'), p.name).toBe('');
      expect(a.querySelector('.escena')?.getAttribute('data-escena'), p.name).toBe(p.name);
    });
    expect(text(destacados()[0].querySelector('dl.cartel dd:nth-of-type(4)'))).toBe('Desarrollador único');
  });
  it('cada persona con url es un enlace a esa url dentro de #proyectos', () => {
    const personas = proyectos.flatMap((p) => [...p.people.companeros, ...p.people.supervisores, ...p.people.gerentes]).filter((q) => q.url);
    expect(personas.length).toBeGreaterThan(0);
    personas.forEach((q) => {
      const a = [...sec().querySelectorAll('a')].find((l) => l.getAttribute('href') === q.url);
      expect(text(a), q.name).toBe(q.name);
    });
    dest.forEach((p, i) => {
      p.people.companeros.filter((q) => q.url).forEach((q) =>
        expect(destacados()[i].querySelector(`dl.cartel a[href="${q.url}"]`), `${p.name}: ${q.name}`).not.toBeNull());
    });
  });
  it('MaqinPro muestra sus 4 hitos', () => {
    const hitos = [...destacados()[0].querySelectorAll('.hitos li')].map(text);
    expect(hitos).toEqual(['636 PR integrados', '42 releases a producción', '2 349 pruebas automáticas', '51 requisitos del TDR cubiertos']);
    expect(destacados()[1].querySelector('.hitos')).toBeNull();
  });
  it('Otros proyectos: un h3 y una fila por proyecto, en orden', () => {
    const h3 = sec().querySelector('h3.otros');
    expect(text(h3)).toBe('Otros proyectos');
    expect(text(h3?.nextElementSibling)).toBe('Encargos más acotados en CorAll D&R y proyectos de cursos de la UPAO.');
    expect(filas().map((f) => text(f.querySelector(':scope > summary .fila-nombre')))).toEqual(['Comphill', 'Totem Multimedia', 'CCAE', 'Control de asistencia IoT', 'Reconocimiento facial']);
    expect(otros.map((p) => p.name)).toEqual(filas().map((f) => text(f.querySelector('.fila-nombre'))));
  });
  it('cada fila: origen y nombre en el summary; lo demás adentro', () => {
    otros.forEach((p, i) => {
      const f = filas()[i];
      const s = f.querySelector(':scope > summary');
      const origen = s?.querySelector('.origen');
      expect(text(origen), p.name).toBe(p.origen.nombre);
      expect(origen?.classList.contains('upao'), p.name).toBe(p.origen.tipo === 'curso');
      expect(text(s?.querySelector('.resumen')), p.name).toBe(p.resumen);
      expect(s?.querySelectorAll('.edificio .piso').length, p.name).toBe(p.construi.length || 2);
      const dentro = f.querySelector('.abierto');
      const hice = dentro?.querySelector('.hice');
      expect(text(hice?.querySelector('.hice-h')), p.name).toBe('qué hice y con quién');
      expect(text(hice?.querySelector('.did')), p.name).toBe(p.did);
      // qué hice va antes de lo que construí
      const ul = dentro?.querySelector('ul.construi');
      if (ul) expect(hice!.compareDocumentPosition(ul) & 4, p.name).toBe(4);
      expect([...(dentro?.querySelectorAll('ul.construi li') ?? [])].map(text), p.name).toEqual(p.construi);
      expect(Boolean(dentro?.querySelector('.construi-h')), p.name).toBe(p.construi.length > 0);
      expect([...(dentro?.querySelectorAll('.stack li') ?? [])].map(text), p.name).toEqual(p.stack);
      if (peopleGroups(p.people).length > 0) expect(text(dentro), p.name).toContain('Equipo: ');
      else expect(dentro?.querySelector('.people'), p.name).toBeNull();
      const reto = dentro?.querySelector('[data-challenge]');
      if (p.challenge) expect(text(reto), p.name).toBe(`El reto: ${p.challenge}`);
      else expect(reto, p.name).toBeNull();
    });
    expect(filas().filter((f) => f.querySelector('.origen.upao')).length).toBe(2);
  });
  it('el edificio de Totem sale punteado', () => {
    const totem = filas()[otros.findIndex((p) => p.name === 'Totem Multimedia')];
    expect(totem.querySelector('.edificio')?.classList.contains('sin-dato')).toBe(true);
    // sin módulos, la fila igual cuenta qué hizo
    const totemP = otros.find((p) => p.name === 'Totem Multimedia')!;
    expect(text(totem.querySelector('.abierto .did'))).toBe(totemP.did);
    expect(totem.querySelector('ul.construi, .construi-h')).toBeNull();
    expect(index.querySelectorAll('#proyectos .edificio.sin-dato').length).toBe(1);
  });
  it('edificios, escenas y grúa son decorativos y no se enfocan', () => {
    const deco = [...index.querySelectorAll('#proyectos .edificio, #proyectos .escena, #proyectos .grua')];
    expect(deco.length).toBeGreaterThanOrEqual(proyectos.length + dest.length);
    for (const d of deco) {
      expect(d.getAttribute('aria-hidden')).toBe('true');
      expect(d.querySelector('a, button, input, [tabindex]')).toBeNull();
    }
  });
  it('sin restos de la línea de tiempo', () => {
    expect(text(sec())).not.toMatch(/commits/i);
    expect(sec().querySelector('.caminante, .linea, .recorrido, .hito')).toBeNull();
  });
  it('el nav enlaza la sección como «experiencia»', () => {
    expect(text(index.querySelector('header a[href="#proyectos"]'))).toBe('experiencia');
  });
});

describe('/ · las obras se mueven', () => {
  const escena = (nombre: string) => index.querySelector(`#proyectos .escena[data-escena="${nombre}"]`);
  it('MaqinPro: el equipo pasa por 4 etapas', () => {
    const etapas = [...(escena('MaqinPro')?.querySelectorAll('.etapa') ?? [])];
    expect(etapas.map(text)).toEqual(['recepción', 'cotización', 'aprueba (QR)', 'garantía']);
  });
  it('Corall-ERP: la boleta con sus 6 líneas y el expediente', () => {
    const e = escena('Corall-ERP');
    const boleta = e?.querySelector('.boleta');
    expect(text(boleta?.querySelector('.titulo'))).toBe('BOLETA DE PAGO');
    expect([...(boleta?.querySelectorAll('.partida .concepto') ?? [])].map(text)).toEqual(['Sueldo', 'Bonos y comisiones', 'Horas extra', 'AFP: aporte · prima · comisión', 'Renta de 5.ª', 'Neto']);
    expect(e?.querySelector('.expediente')).not.toBeNull();
  });
  it('Comphill: balanza, camión, garita y barras, dentro de su fila', () => {
    const fila = [...index.querySelectorAll('#proyectos details.fila')].find((f) => text(f.querySelector('.fila-nombre')) === 'Comphill');
    const e = fila?.querySelector('.abierto .escena[data-escena="Comphill"]');
    expect(e?.getAttribute('aria-hidden')).toBe('true');
    for (const sel of ['.balanza', '.camion', '.garita', '.barras']) expect(e?.querySelector(sel), sel).not.toBeNull();
    // solo Comphill tiene escena entre los otros proyectos
    expect(index.querySelectorAll('#proyectos details.fila .escena').length).toBe(1);
  });
  it('la grúa va en el encabezado de la sección', () => {
    const grua = index.querySelector('#proyectos > .grua');
    expect(grua?.getAttribute('aria-hidden')).toBe('true');
    expect(grua!.compareDocumentPosition(index.querySelector('#proyectos h2')!) & 4).toBe(4);
  });
});

describe('/ · áreas', () => {
  const areas = ['Planificación y método', 'Backend y datos', 'Frontend y diseño', 'Infraestructura y despliegue', 'Calidad y seguridad', 'Documentación y conocimiento'];
  const paneles = () => [...index.querySelectorAll('#oficios .panel-area')];
  it('seis pestañas nativas, la primera elegida', () => {
    const radios = [...index.querySelectorAll('#oficios input[type="radio"][name="area"]')];
    expect(radios.length).toBe(6);
    radios.forEach((r, i) => {
      const label = index.querySelector(`#oficios label[for="${r.id}"]`);
      expect(text(label), areas[i]).toBe(areas[i]);
      expect(label?.querySelector('.spr')?.getAttribute('style')).toContain(`url(/sprites/${oficios[i].sprite}.png)`);
    });
    expect(radios[0].hasAttribute('checked')).toBe(true);
    expect(radios.slice(1).some((r) => r.hasAttribute('checked'))).toBe(false);
    const grupo = index.querySelector('#oficios [role="radiogroup"]');
    expect(grupo?.getAttribute('aria-labelledby')).toBe('oficios-h');
    expect(grupo?.querySelectorAll('input[type="radio"]').length).toBe(6);
  });
  it('cada panel tiene su área, herramientas y uso, sin nombres de oficio', () => {
    expect(paneles().map((p) => text(p.querySelector('h3')))).toEqual(areas);
    expect(indexHtml).not.toMatch(/Capataz|Maestro de obra|Decorador|Electricista|Doble de riesgo|Archivista/);
    oficios.forEach((o, i) => {
      const lis = [...paneles()[i].querySelectorAll('li')];
      expect(lis.map((li) => text(li.querySelector('.herr')))).toEqual(o.tags);
      o.tags.forEach((tag, j) => {
        const usados = proyectosDe(tag, [...proyectos, esteSitio]);
        const n = lis[j].querySelector('.n');
        if (usados.length === 0) return expect(n, tag).toBeNull();
        expect(text(n), tag).toBe(String(usados.length));
        expect(n?.getAttribute('title'), tag).toBe(usados.join(', '));
        expect(text(lis[j].querySelector('.sr')), tag).toBe(`(${usados.join(', ')})`);
      });
    });
    expect(text(paneles()[1].querySelector('li .n'))).toBe('4');
  });
  it('En proyectos', () => {
    expect(text(paneles()[1])).toContain('En proyectos: Reconocimiento facial, Totem Multimedia, Corall-ERP, MaqinPro, Comphill. El número: en cuántos proyectos (de Experiencia y este sitio) la usé.');
    expect(text(paneles()[3])).toContain('En proyectos: Este sitio.');
    expect(text(paneles()[4])).toContain('En proyectos: MaqinPro, Este sitio.');
    expect(text(paneles()[5])).toContain('Herramientas de uso diario; no forman parte del stack de los proyectos listados.');
    expect(text(paneles()[5])).not.toContain('En proyectos');
  });
  it('las etiquetas son herramientas, no prácticas', () => {
    const calidad = oficios.find((o) => o.sprite === 'doble')!;
    expect(calidad.tags).toEqual(['Playwright', 'Vitest', 'Testing Library', 'ESLint', 'axe', 'Lighthouse', 'Sentry', 'Postman']);
    expect(oficios.flatMap((o) => o.tags)).not.toContain('Caja negra');
  });
  it('el certificado queda en Planificación, sin datos personales', () => {
    expect(text(paneles()[0])).toContain('Programa de especialización en Metodologías Ágiles · IED Stratton · 120 h · 19/20');
    expect(paneles().slice(1).some((p) => text(p)?.includes('IED Stratton'))).toBe(false);
    expect(indexHtml).not.toMatch(/72539291/);
  });
});

describe('/ · cómo trabajo', () => {
  it('tiene el título y el texto de comoTrabajo', () => {
    const ia = index.querySelector('#ia');
    expect(text(ia?.querySelector('h2'))).toBe('Proceso de trabajo con IA');
    expect(text(ia)).toContain(comoTrabajo.replace(/\s+/g, ' ').trim());
  });
});

describe('/ · página', () => {
  it('el título del hero dice qué construye, de punta a punta', () => {
    expect(text(index.querySelector('#top h1'))).toBe('Desarrollo sistemas web de punta a punta.');
  });
  it('los monigotes de la obra son botones con su área', () => {
    const nombres = [...index.querySelectorAll('#top [data-obra] button.quien')].map((b) => b.getAttribute('aria-label'));
    expect(nombres).toContain('Planificación y método');
    expect(nombres).toContain('Bryan Marin');
  });
  it('la escena de la obra tiene a los 6 oficios y a Bryan', () => {
    const urls = [...index.querySelectorAll('[data-obra] .spr')].map((s) => s.getAttribute('style') ?? '');
    for (const o of oficios) expect(urls.some((u) => u.includes(`url(/sprites/${o.sprite}.png)`)), o.sprite).toBe(true);
    expect(urls.some((u) => u.includes('url(/sprites/bryan.png)'))).toBe(true);
  });
  it('no nombra herramientas', () => {
    // los enlaces del ciclo apuntan a docs/superpowers del repo: se mira lo que se lee, no el href
    expect(indexHtml.replace(/href="[^"]*"/g, '')).not.toMatch(/hallmark|ponytail|superpowers|safety-net/i);
  });
  it('enlaza a /casa desde el encabezado y desde la puerta', () => {
    const toCasa = [...index.querySelectorAll('a[href="/casa"]')].map(text);
    expect(toCasa).toContain('la casa →');
    expect(toCasa.some((t) => t?.includes('entrar a la casa →'))).toBe(true);
  });
  it('enlaza a las secciones, a GitHub y a LinkedIn', () => {
    const hrefs = [...index.querySelectorAll('header a')].map((a) => a.getAttribute('href'));
    for (const h of ['#proyectos', '#oficios', '#ia', 'https://github.com/BMarin2003', 'https://www.linkedin.com/in/bmarin2003']) {
      expect(hrefs).toContain(h);
    }
  });
  it('solo carga el script de la obra', () => {
    expect((indexHtml.match(/<script(?![^>]*ld\+json)/gi) ?? []).length).toBeLessThanOrEqual(2);
    expect(indexHtml).not.toMatch(/pixi/i);
    expect(indexHtml).toContain("sessionStorage.getItem('obra-armada')");
  });
  it('declara es-PE y a Bryan en JSON-LD, sin datos privados', () => {
    expect(indexHtml).toMatch(/<html lang="es-PE"/);
    const ld = JSON.parse(indexHtml.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
    expect(ld).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Bryan Marin Yupanqui',
      jobTitle: 'Ingeniero de sistemas junior',
      address: { '@type': 'PostalAddress', addressLocality: 'Trujillo', addressCountry: 'PE' },
    });
    expect(ld.sameAs).toEqual(['https://github.com/BMarin2003', 'https://www.linkedin.com/in/bmarin2003']);
    expect(JSON.stringify(ld)).not.toMatch(/email|telephone|streetAddress|gmail/i);
  });
  it('todo sprite es decorativo', () => {
    const sprites = [...index.querySelectorAll('.spr')];
    expect(sprites.length).toBeGreaterThan(0);
    for (const s of sprites) expect(s.getAttribute('aria-hidden')).toBe('true');
  });
  it('el pie acredita a Claude y queda fuera de main', () => {
    expect(index.querySelector('footer')?.textContent).toContain('Construido junto a Claude (Anthropic)');
    expect(index.querySelector('main')).not.toBeNull();
    expect(index.querySelector('main footer')).toBeNull();
  });
});

// nombre accesible: aria-label o el texto que no está oculto al lector
const nombre = (el: Element | null | undefined) => {
  if (!el) return undefined;
  const label = el.getAttribute('aria-label');
  if (label) return label.trim();
  const c = el.cloneNode(true) as Element;
  c.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  return text(c);
};

describe('/ · la puerta', () => {
  const band = () => index.querySelector('section.puerta-band');
  it('la franja tiene su h2 y la nombra', () => {
    const h2 = band()?.querySelector('h2');
    expect(text(h2)).toBe('Fuera del trabajo');
    expect(band()?.getAttribute('aria-labelledby')).toBe(h2?.id);
    expect(text(band()?.querySelector('.puerta-kicker'))).toBe('DESPUÉS DE LAS 6');
    expect(text(band())).toContain('Rol, juegos, series y lo que suena ahora en Spotify.');
  });
  it('un solo enlace, a la casa, con su nombre', () => {
    const links = [...(band()?.querySelectorAll('a') ?? [])];
    expect(links.length).toBe(1);
    expect(links[0].getAttribute('href')).toBe('/casa');
    expect(nombre(links[0])).toBe('entrar a la casa');
    expect(text(links[0])).toContain('entrar a la casa →');
    expect(links[0].contains(band()!.querySelector('h2'))).toBe(false);
  });
  it('cielo, estrellas, suelo, monigotes y casa son decorativos', () => {
    for (const sel of ['.puerta-noche', '.puerta-estrellas', '.puerta-suelo', '.puerta-casa', '.puerta-llega']) {
      expect(band()?.querySelector(sel)?.getAttribute('aria-hidden'), sel).toBe('true');
    }
    const salen = [...(band()?.querySelectorAll('.puerta-sale') ?? [])];
    expect(salen.length).toBe(2);
    for (const s of salen) expect(s.getAttribute('aria-hidden')).toBe('true');
    const urls = [...(band()?.querySelectorAll('.spr') ?? [])].map((s) => s.getAttribute('style') ?? '');
    for (const n of ['bryan', 'capataz', 'maestro']) expect(urls.some((u) => u.includes(`url(/sprites/${n}.png)`)), n).toBe(true);
    // lo oculto al lector no puede tener el enlace dentro
    for (const h of band()?.querySelectorAll('[aria-hidden="true"]') ?? []) expect(h.querySelector('a')).toBeNull();
  });
});

describe('/casa', () => {
  it('tiene el h1 de noche y el parlante', () => {
    expect(text(casa.querySelector('h1'))).toBe('La casa, después de las 6');
    expect(casa.querySelector('[data-speaker]')).not.toBeNull();
  });
  it('vuelve a la obra', () => {
    const back = casa.querySelector('a[href="/"]');
    expect(text(back)).toBe('← volver a la obra');
  });
  it('carga la rotación y el parlante', () => {
    expect(casaHtml).toMatch(/<script/i);
  });
  it('tiene el mismo pie que /', () => {
    expect(text(casa.querySelector('footer'))).toBe(text(index.querySelector('footer')));
  });
});

describe('/ · ciclo de cómo trabajo', () => {
  const pasos: [string, string, string, string][] = [
    ['Entender', 'Antes de escribir código: qué se necesita, para quién y con qué datos reales.', 'Portada del sitio: la referencia fue runkiri.com', 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/specs/2026-11-23-hero-obra-viva-design.md'],
    ['Decidir', 'Bocetos para comparar y un diseño escrito que apruebo antes de construir.', 'Portada del sitio: 2 bocetos, elegí la mezcla y aprobé el diseño', 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/specs/2026-11-23-hero-obra-viva-design.md'],
    ['Construir junto a Claude', 'Un plan por tareas chicas, cada una con sus tests escritos antes del código.', 'Portada del sitio: plan de 4 tareas', 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/plans/2026-11-23-hero-obra-viva.md'],
    ['Revisar', 'Code review por tarea y del cambio completo; mido y verifico en vivo.', 'Este sitio: los tests corren en cada deploy', 'https://github.com/BMarin2003/portafolio-bmarin2003/actions'],
  ];
  it('tiene 4 pasos con su frase y su prueba enlazada', () => {
    const arts = [...index.querySelectorAll('#ia article')];
    expect(arts.map((a) => text(a.querySelector('h3')))).toEqual(pasos.map((p) => p[0]));
    pasos.forEach(([, frase, prueba, href], i) => {
      expect(text(arts[i])).toContain(frase);
      const a = arts[i].querySelector('a');
      expect(text(a)).toBe(prueba);
      expect(a?.getAttribute('href')).toBe(href);
    });
  });
  it('cierra enlazando a la carpeta de diseños y planes', () => {
    const a = index.querySelector('#ia .ciclo-cierre a');
    expect(text(a?.parentElement)).toBe('El diseño y el plan de cada parte de este sitio están en su repositorio: ver el proceso en GitHub →');
    expect(a?.getAttribute('href')).toBe('https://github.com/BMarin2003/portafolio-bmarin2003/tree/main/docs/superpowers');
  });
  it('la cinta y el bloque son decorativos', () => {
    expect(index.querySelector('#ia .cinta')?.getAttribute('aria-hidden')).toBe('true');
    expect(index.querySelector('#ia .bloque')?.getAttribute('aria-hidden')).toBe('true');
  });
});
