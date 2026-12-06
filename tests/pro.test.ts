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
  const orden = proyectos; // en el orden de los datos
  const articles = () => [...index.querySelectorAll('#proyectos article')];
  it('lleva la entradilla de la sección', () => {
    expect(text(index.querySelector('#proyectos > p.seccion-lede'))).toBe('Cinco proyectos desde febrero de 2026: rol, stack, equipo y reto de cada uno.');
  });
  it('un article por proyecto, en el orden de los datos', () => {
    const names = [...index.querySelectorAll('#proyectos .recorrido article.hito h3')].map(text);
    expect(names).toEqual(orden.map((p) => p.name));
    expect(names[0]).toBe('MaqinPro');
    expect(names.at(-1)).toBe('Reconocimiento facial');
  });
  it('cada proyecto lleva el sprite de su oficio', () => {
    orden.forEach((p, i) => {
      const spr = articles()[i].querySelector('.spr');
      expect(spr?.getAttribute('style'), p.name).toContain(`url(/sprites/${p.sprite}.png)`);
    });
  });
  it('cada proyecto muestra período, rol, resumen y tecnologías', () => {
    orden.forEach((p, i) => {
      const a = articles()[i];
      const t = text(a) ?? '';
      expect(text(a.querySelector('.periodo')), p.name).toBe(periodo(p.desde, p.hasta, 'es'));
      expect(a.querySelector('.commits'), p.name).toBeNull();
      expect(text(a.querySelector('.resumen')), p.name).toBe(p.resumen);
      expect(t).toContain(p.rol);
      expect([...a.querySelectorAll('.stack li')].map(text)).toEqual(p.stack);
    });
  });
  it('el detalle está en un details: texto, personas y reto', () => {
    orden.forEach((p, i) => {
      const d = articles()[i].querySelector('details');
      expect(text(d?.querySelector(':scope > summary')), p.name).toBe('qué hice y con quién');
      const t = text(d) ?? '';
      expect(t).toContain(p.did);
      if (peopleGroups(p.people).length > 0) expect(t).toMatch(/Equipo: /);
      expect(t).not.toMatch(/estimad/);
      if (p.challenge) expect(d?.querySelector('[data-challenge]')).not.toBeNull();
    });
  });
  it('muestra "El reto" solo en los proyectos que lo tienen', () => {
    orden.forEach((p, i) => {
      const reto = articles()[i].querySelector('[data-challenge]');
      if (p.challenge) expect(text(reto)).toBe(`El reto: ${p.challenge}`);
      else expect(reto).toBeNull();
    });
    expect(proyectos.find((p) => p.name === 'MaqinPro')?.challenge).toContain('En proceso en el taller');
  });
  it('línea y monigotes decorativos', () => {
    const r = index.querySelector('#proyectos .recorrido');
    expect(r?.querySelector('.linea')?.getAttribute('aria-hidden')).toBe('true');
    expect(r?.querySelector('.caminante')?.getAttribute('aria-hidden')).toBe('true');
    expect(r?.querySelector('.caminante .spr')?.getAttribute('style')).toContain('url(/sprites/bryan.png)');
    const puntos = [...(r?.querySelectorAll('.hito .punto') ?? [])];
    expect(puntos.length).toBe(proyectos.length);
    for (const n of puntos) expect(n.getAttribute('aria-hidden')).toBe('true');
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
