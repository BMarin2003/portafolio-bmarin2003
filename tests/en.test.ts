import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import Index from '../src/pages/index.astro';
import IndexEn from '../src/pages/en/index.astro';
import CasaEn from '../src/pages/en/casa.astro';
import { oficios, proyectos, screens } from '../src/data/site';
import { esteSitioEn, proyectosEn, oficiosEn, screensEn } from '../src/data/site.en';
import { href, otraRuta } from '../src/i18n';
import { groupSeparator, opening, peopleGroups, separator } from '../src/lib/text';
import { periodo } from '../src/lib/periodo';
import { proyectosDe } from '../src/lib/uso';
import { findPlaceholders } from '../scripts/check-placeholders.mjs';

const parse = (html: string) => {
  const win = new Window();
  win.document.write(html);
  return win.document as unknown as Document;
};
const text = (el: Element | null | undefined) => el?.textContent?.replace(/\s+/g, ' ').trim();

let es: Document;
let en: Document;
let casa: Document;
let enHtml: string;
let casaHtml: string;

beforeAll(async () => {
  const c = await AstroContainer.create({ astroConfig: { site: 'https://example.com' } as never });
  es = parse(await c.renderToString(Index, { request: new Request('https://example.com/') }));
  enHtml = await c.renderToString(IndexEn, { request: new Request('https://example.com/en/') });
  casaHtml = await c.renderToString(CasaEn, { request: new Request('https://example.com/en/casa') });
  en = parse(enHtml);
  casa = parse(casaHtml);
});

describe('rutas', () => {
  it('el inglés va bajo /en y cada página apunta a su par', () => {
    expect(href('en', '/')).toBe('/en/');
    expect(href('en', '/casa')).toBe('/en/casa');
    expect(href('es', '/casa')).toBe('/casa');
    expect(otraRuta('/')).toEqual({ lang: 'en', path: '/en/' });
    expect(otraRuta('/casa')).toEqual({ lang: 'en', path: '/en/casa' });
    expect(otraRuta('/en/casa')).toEqual({ lang: 'es', path: '/casa' });
    expect(otraRuta('/en/')).toEqual({ lang: 'es', path: '/' });
  });
});

describe('datos en inglés', () => {
  it('cambian solo los textos: mismas personas, sprites, etiquetas y enlaces', () => {
    expect(proyectosEn.slice(0, 5).map((p) => p.name)).toEqual(proyectos.slice(0, 5).map((p) => p.name));
    expect(proyectosEn.slice(5).map((p) => p.name)).toEqual(['IoT attendance control', 'Face recognition']);
    proyectos.forEach((p, i) => {
      const en = proyectosEn[i];
      const upao = p.origen.tipo === 'curso';
      expect(en.name === p.name, p.name).toBe(!upao);
      expect(en).toMatchObject({ sprite: p.sprite, people: p.people, stack: p.stack, desde: p.desde });
      expect(en.marca).toBe(p.marca);
      expect(en.hasta).toBe(p.hasta);
      expect(en.did).not.toBe(p.did);
      expect(en.rol).not.toBe(p.rol);
      expect(en.construi.length).toBe(p.construi.length);
      expect(Boolean(en.challenge)).toBe(Boolean(p.challenge));
    });
    expect(proyectosEn[0].hitos?.map((h) => h.cifra)).toEqual(['636', '42', '2,349', '51']);
    expect(proyectosEn[5].origen.nombre).toBe('UPAO · Internet of Things');
    expect(proyectosEn[6].origen.nombre).toBe('UPAO · Computer Perception');
    oficios.forEach((o, i) => {
      expect(oficiosEn[i].sprite).toBe(o.sprite);
      expect(oficiosEn[i].area).not.toBe(o.area);
      expect(oficiosEn[i].tags).toEqual(o.tags);
    });
    expect(screensEn.map((s) => s.sourceUrl)).toEqual(screens.map((s) => s.sourceUrl));
    expect(screensEn.map((s) => s.title)).toContain('Django Unchained');
  });
});

describe('personas en inglés', () => {
  it('une con "and" y no concuerda en número', () => {
    expect(separator(0, 2, 'en')).toBe(' and ');
    const g = peopleGroups({ companeros: [{ name: 'A' }], supervisores: [], gerentes: [{ name: 'B' }, { name: 'C' }] }, 'en');
    expect(g.map((x) => x.label)).toEqual(['teammate', 'managers']);
    expect(opening('en')).toBe('Team:');
    expect(groupSeparator(0, 2)).toBe('; ');
  });
});

describe('/en/', () => {
  it('declara el idioma y el par en español', () => {
    expect(en.documentElement.getAttribute('lang')).toBe('en');
    expect(en.querySelector('link[rel="alternate"][hreflang="es"]')?.getAttribute('href')).toBe('https://example.com/');
    expect(en.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe('en_US');
    expect(es.querySelector('link[rel="alternate"][hreflang="en"]')?.getAttribute('href')).toBe('https://example.com/en/');
  });
  it('muestra Experience en inglés: destacados, cartel y otros proyectos', () => {
    expect(text(en.querySelector('h1'))).toBe('I build web systems end to end.');
    expect(text(en.querySelector('#proyectos h2'))).toBe('Experience');
    expect(text(en.querySelector('#proyectos > p.seccion-lede'))).toBe('Seven projects: five at CorAll D&R and two from UPAO courses. First, the two where I did the most design work and made the architecture and workflow decisions.');
    expect(text(en.querySelector('header a[href="#proyectos"]'))).toBe('experience');
    const dest = proyectosEn.filter((p) => p.destacado);
    const otros = proyectosEn.filter((p) => !p.destacado);
    const articles = [...en.querySelectorAll('#proyectos article.destacado')];
    expect(articles.map((a) => text(a.querySelector('h3')))).toEqual(['MaqinPro', 'Corall-ERP']);
    dest.forEach((p, i) => {
      const a = articles[i];
      expect(text(a.querySelector('.rol')), p.name).toBe(p.rol);
      expect(text(a.querySelector('.resumen')), p.name).toBe(p.resumen);
      expect(text(a.querySelector('.construi-h')), p.name).toBe('What I built');
      expect([...a.querySelectorAll('ul.construi li')].map(text), p.name).toEqual(p.construi);
      expect([...a.querySelectorAll('.stack li')].map(text), p.name).toEqual(p.stack);
      expect(text(a.querySelector('[data-challenge]')), p.name).toBe(`The challenge: ${p.challenge}`);
      expect([...a.querySelectorAll('dl.cartel dt')].map(text), p.name).toEqual(['Client', 'Origin', 'Period', 'Role', 'Team', 'Supervision', 'Management']);
      const cartelText = text(a.querySelector('dl.cartel'));
      [...p.people.companeros, ...p.people.supervisores, ...p.people.gerentes].forEach((q) => expect(cartelText, `${p.name}: ${q.name}`).toContain(q.name));
      [...p.people.companeros, ...p.people.supervisores, ...p.people.gerentes].filter((q) => q.url).forEach((q) =>
        expect(text(a.querySelector(`dl.cartel a[href="${q.url}"]`)), `${p.name}: ${q.name}`).toBe(q.name));
      expect(text(a.querySelector('dl.cartel dd:nth-of-type(3)')), p.name).toBe(periodo(p.desde, p.hasta, 'en'));
      expect(a.querySelectorAll('.edificio .piso').length, p.name).toBe(p.construi.length);
      expect(a.querySelector('img')?.getAttribute('alt'), p.name).toBe('');
    });
    expect(text(articles[0].querySelector('dl.cartel dd:nth-of-type(4)'))).toBe('Sole developer');
    expect([...articles[0].querySelectorAll('.hitos li')].map(text)).toEqual(['636 merged PRs', '42 production releases', '2,349 automated tests', '51 TDR requirements covered']);
    expect(text(en.querySelector('#proyectos h3.otros'))).toBe('Other projects');
    expect(text(en.querySelector('#proyectos h3.otros + p'))).toBe('Smaller assignments at CorAll D&R and UPAO course projects.');
    const filas = [...en.querySelectorAll('#proyectos details.fila')];
    expect(filas.map((f) => text(f.querySelector('summary .fila-nombre')))).toEqual(otros.map((p) => p.name));
    otros.forEach((p, i) => {
      const f = filas[i];
      expect(text(f.querySelector('summary .origen')), p.name).toBe(p.origen.nombre);
      expect(text(f.querySelector('summary .resumen')), p.name).toBe(p.resumen);
      expect([...f.querySelectorAll('.abierto .stack li')].map(text), p.name).toEqual(p.stack);
      expect(text(f.querySelector('.abierto .hice-h')), p.name).toBe('what I did and with whom');
      expect(text(f.querySelector('.abierto .did')), p.name).toBe(p.did);
      if (p.name === 'Totem Multimedia') expect(f.querySelector('ul.construi'), p.name).toBeNull();
      if (peopleGroups(p.people, 'en').length > 0) expect(text(f.querySelector('.abierto')), p.name).toContain('Team: ');
      if (p.challenge) expect(text(f.querySelector('[data-challenge]')), p.name).toBe(`The challenge: ${p.challenge}`);
    });
    expect(text(en.querySelector('#proyectos'))).not.toContain('esteemed');
    expect([...en.querySelectorAll('#oficios h3')].map(text)).toEqual(oficiosEn.map((o) => o.area));
    expect(enHtml).not.toMatch(/Foreman|Master builder|Stunt double|Archivist/);
  });
  it('la obra dice las áreas en inglés', () => {
    const nombres = [...en.querySelectorAll('#top [data-obra] button.quien')].map((b) => b.getAttribute('aria-label'));
    expect(nombres).toContain('Planning and method');
    expect(nombres).toContain('Bryan Marin');
  });
  it('enlaza a la casa en inglés y al español', () => {
    expect(en.querySelectorAll('a[href="/en/casa"]').length).toBe(2);
    expect(en.querySelector('header a[hreflang="es"]')?.getAttribute('href')).toBe('/');
    expect(es.querySelector('header a[hreflang="en"]')?.getAttribute('href')).toBe('/en/');
  });
  it('solo carga el script de la obra ni deja corchetes', () => {
    expect((enHtml.match(/<script(?![^>]*ld\+json)/gi) ?? []).length).toBeLessThanOrEqual(2);
    expect(enHtml).toContain('"jobTitle":"Junior systems engineer"');
    expect(enHtml).not.toMatch(/pixi/i);
    expect(findPlaceholders(enHtml)).toEqual([]);
  });
});

describe('/en/ · the scenes', () => {
  it('los rótulos de las escenas van en inglés', () => {
    const escena = (nombre: string) => en.querySelector(`#proyectos .escena[data-escena="${nombre}"]`);
    expect([...(escena('MaqinPro')?.querySelectorAll('.etapa') ?? [])].map(text)).toEqual(['intake', 'quote', 'approves (QR)', 'warranty']);
    const boleta = escena('Corall-ERP')?.querySelector('.boleta');
    expect(text(boleta?.querySelector('.titulo'))).toBe('PAYSLIP');
    expect([...(boleta?.querySelectorAll('.partida .concepto') ?? [])].map(text)).toEqual(['Salary', 'Bonuses and commissions', 'Overtime', 'Pension (AFP): contribution · premium · fee', '5th-category income tax', 'Net']);
    expect(escena('Comphill')?.querySelector('.camion')).not.toBeNull();
    const pies = [...en.querySelectorAll('#proyectos .escena .pie')].map(text);
    expect(pies).toEqual(['from intake to warranty', 'the payslip and the employee file', 'weighing, gate and dashboard']);
  });
});

describe('/en/ · the door', () => {
  const band = () => en.querySelector('section.puerta-band');
  it('the band has its h2 and one link to the house, named', () => {
    const h2 = band()?.querySelector('h2');
    expect(text(h2)).toBe('Outside work');
    expect(band()?.getAttribute('aria-labelledby')).toBe(h2?.id);
    expect(text(band()?.querySelector('.puerta-kicker'))).toBe('AFTER 6');
    const links = [...(band()?.querySelectorAll('a') ?? [])];
    expect(links.length).toBe(1);
    expect(links[0].getAttribute('href')).toBe('/en/casa');
    const c = links[0].cloneNode(true) as Element;
    c.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    expect(links[0].getAttribute('aria-label') ?? text(c)).toBe('enter the house');
    expect(text(links[0])).toContain('enter the house →');
  });
  it('sky, stars, crew and house are decorative', () => {
    for (const sel of ['.puerta-noche', '.puerta-estrellas', '.puerta-suelo', '.puerta-casa', '.puerta-llega', '.puerta-sale']) {
      expect(band()?.querySelector(sel)?.getAttribute('aria-hidden'), sel).toBe('true');
    }
  });
});

describe('/en/ · areas', () => {
  const paneles = () => [...en.querySelectorAll('#oficios .panel-area')];
  it('six native tabs labelled with their area, the first one chosen', () => {
    const radios = [...en.querySelectorAll('#oficios input[type="radio"][name="area"]')];
    expect(radios.length).toBe(6);
    radios.forEach((r, i) => expect(text(en.querySelector(`#oficios label[for="${r.id}"]`))).toBe(oficiosEn[i].area));
    expect(radios[0].hasAttribute('checked')).toBe(true);
  });
  it('each panel has its area, tools and usage', () => {
    expect(paneles().map((p) => text(p.querySelector('h3')))).toEqual(oficiosEn.map((o) => o.area));
    oficiosEn.forEach((o, i) => {
      const lis = [...paneles()[i].querySelectorAll('li')];
      expect(lis.map((li) => text(li.querySelector('.herr')))).toEqual(o.tags);
      o.tags.forEach((tag, j) => {
        const usados = proyectosDe(tag, [...proyectosEn, esteSitioEn]);
        const n = lis[j].querySelector('.n');
        if (usados.length === 0) return expect(n, tag).toBeNull();
        expect(text(n), tag).toBe(String(usados.length));
        expect(n?.getAttribute('title'), tag).toBe(usados.join(', '));
      });
    });
  });
  it('Used on, everyday tools and the credential', () => {
    expect(text(paneles()[1])).toContain('Used on: Face recognition, Totem Multimedia, Corall-ERP, MaqinPro, Comphill. The number: how many projects (in Experience and this site) I used it on.');
    expect(text(paneles()[3])).toContain('Used on: This site.');
    expect(text(paneles()[5])).toContain('Everyday tools; not part of the stack of the projects listed.');
    expect(text(paneles()[0])).toContain(oficiosEn[0].cert);
  });
});

describe('/en/casa', () => {
  it('está en inglés, vuelve a /en/ y tiene la misma estructura accesible', () => {
    expect(casa.documentElement.getAttribute('lang')).toBe('en');
    expect(text(casa.querySelector('h1'))).toBe('The house, after 6');
    expect(text(casa.querySelector('a[href="/en/"]'))).toBe('← back to the site');
    expect([...casa.querySelectorAll('section.hab h2')].map(text)).toEqual(['Games', 'What I watch', 'Role-playing']);
    expect(casa.querySelector('a[aria-label="RimWorld via Steam"]')).not.toBeNull();
    expect(text(casa.body)).toContain('I play and run D&D and Cyberpunk RED, online.');
    expect(casaHtml).toContain('Django Unchained');
    expect(findPlaceholders(casaHtml)).toEqual([]);
  });
});

describe('datos del recorrido en inglés', () => {
  it('conserva período y stack; el resumen se traduce', () => {
    proyectosEn.forEach((p, i) => {
      const o = proyectos[i];
      expect({ desde: p.desde, hasta: p.hasta, stack: p.stack }).toEqual({ desde: o.desde, hasta: o.hasta, stack: o.stack });
      expect(p.resumen).not.toBe(o.resumen);
      expect(p).not.toHaveProperty('commits');
    });
  });
});

describe('/en/ · cycle of how I work', () => {
  const pasos: [string, string, string, string][] = [
    ['Understand', 'Before writing code: what is needed, for whom and with what real data.', 'Site header: the reference was runkiri.com', 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/specs/2026-11-23-hero-obra-viva-design.md'],
    ['Decide', 'Sketches to compare and a written design I approve before building.', 'Site header: 2 sketches, I picked the mix and approved the design', 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/specs/2026-11-23-hero-obra-viva-design.md'],
    ['Build alongside Claude', 'A plan of small tasks, each with its tests written before the code.', 'Site header: a 4-task plan', 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/plans/2026-11-23-hero-obra-viva.md'],
    ['Review', 'Code review per task and of the whole change; I measure and verify live.', 'This site: tests run on every deploy', 'https://github.com/BMarin2003/portafolio-bmarin2003/actions'],
  ];
  it('tiene 4 pasos con su frase y su prueba enlazada', () => {
    const arts = [...en.querySelectorAll('#ia article')];
    expect(arts.map((a) => text(a.querySelector('h3')))).toEqual(pasos.map((p) => p[0]));
    pasos.forEach(([, frase, prueba, href], i) => {
      expect(text(arts[i])).toContain(frase);
      const a = arts[i].querySelector('a');
      expect(text(a)).toBe(prueba);
      expect(a?.getAttribute('href')).toBe(href);
    });
  });
  it('cierra enlazando a la carpeta de diseños y planes', () => {
    const a = en.querySelector('#ia .ciclo-cierre a');
    expect(text(a?.parentElement)).toBe('The design and plan of every part of this site are in its repository: see the process on GitHub →');
    expect(a?.getAttribute('href')).toBe('https://github.com/BMarin2003/portafolio-bmarin2003/tree/main/docs/superpowers');
  });
  it('la cinta y el bloque son decorativos', () => {
    expect(en.querySelector('#ia .cinta')?.getAttribute('aria-hidden')).toBe('true');
    expect(en.querySelector('#ia .bloque')?.getAttribute('aria-hidden')).toBe('true');
  });
});
