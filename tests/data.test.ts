import { describe, expect, it } from 'vitest';
import { bands, games, manuales, oficios, proyectos, screens } from '../src/data/site';
import type { Proyecto } from '../src/data/site';
import { proyectosEn } from '../src/data/site.en';
import { spriteMeta } from '../src/lib/sprite-meta';

describe('oficios', () => {
  it('son los seis, en orden', () => {
    expect(oficios.map((o) => o.sprite)).toEqual(['capataz', 'maestro', 'decorador', 'electricista', 'doble', 'archivista']);
  });
  it('cada sprite de oficios y de proyectos existe', () => {
    for (const name of [...oficios.map((o) => o.sprite), ...proyectos.map((p) => p.sprite)]) {
      expect(() => spriteMeta(name, 'idle')).not.toThrow();
    }
  });
  it('ningún área nombra herramientas', () => {
    const texto = [...oficios.map((o) => o.area), ...proyectos.map((p) => p.rol)].join(' ');
    expect(texto).not.toMatch(/hallmark|ponytail|superpowers|safety|obsidian/i);
  });
});

describe('proyectos de Experiencia', () => {
  const textos = (x: unknown): string[] => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(textos) : x && typeof x === 'object' ? Object.values(x).flatMap(textos) : []);
  const nombres = ['MaqinPro', 'Corall-ERP', 'Este sitio', 'Comphill', 'Totem Multimedia', 'CCAE', 'Control de asistencia IoT', 'Reconocimiento facial'];
  it('el orden', () => {
    expect(proyectos.map((p) => p.name)).toEqual(nombres);
  });
  it('los destacados', () => {
    expect(proyectos.filter((p) => p.destacado).map((p) => p.name)).toEqual(['MaqinPro', 'Corall-ERP']);
  });
  it('los roles, en orden', () => {
    expect(proyectos.map((p) => p.rol)).toEqual(['DESARROLLADOR ÚNICO', 'DESARROLLADOR · LEVANTAMIENTO DE PROCESOS', 'DISEÑO Y DESARROLLO', 'CIERRE DE PROYECTO', 'DESARROLLADOR', 'DISEÑO DE UI', 'APP ADMINISTRATIVA', 'API Y MODELO']);
  });
  it('el origen', () => {
    [...proyectos.slice(0, 2), ...proyectos.slice(3, 6)].forEach((p) => expect(p.origen).toEqual({ tipo: 'empresa', nombre: 'CorAll D&R' }));
    expect(proyectos[2].origen).toEqual({ tipo: 'propio', nombre: 'Proyecto personal' });
    expect(proyectos[6].origen).toEqual({ tipo: 'curso', nombre: 'UPAO · Internet de las cosas' });
    expect(proyectos[7].origen).toEqual({ tipo: 'curso', nombre: 'UPAO · Percepción computacional' });
  });
  it('un ítem de «lo que construí» por módulo', () => {
    expect(proyectos.map((p) => p.construi.length)).toEqual([6, 4, 5, 5, 0, 1, 4, 3]);
    expect(proyectos[5].construi).toEqual(['Diseño de un par de interfaces de su extranet.']);
  });
  it('MaqinPro trae sus 4 hitos', () => {
    expect(proyectos[0].hitos?.map((h) => h.cifra)).toEqual(['636', '42', '2 349', '51']);
    expect(proyectos.slice(1).every((p) => !p.hitos)).toBe(true);
  });
  it('solo MaqinPro, Corall-ERP y Comphill tienen marca, con su logo', () => {
    const conMarca = proyectos.filter((p) => p.marca);
    expect(conMarca.map((p) => p.name)).toEqual(['MaqinPro', 'Corall-ERP', 'Comphill']);
    conMarca.forEach((p) => expect(p.marca?.logo.src, p.name).toBeTruthy());
    expect(conMarca.map((p) => p.marca?.fondo)).toEqual(['#1a1a1a', '#b11820', '#251f5b']);
  });
  it('ya no llevan commits', () => {
    for (const p of proyectos) expect(p, p.name).not.toHaveProperty('commits');
  });
  it('rol, resumen, construi e hitos no dan protagonismo a la IA (es y en)', () => {
    const vistos = (p: Proyecto) => textos([p.rol, p.resumen, p.construi, p.hitos]);
    for (const p of proyectos) for (const t of vistos(p)) expect(t, p.name).not.toMatch(/Claude|IA\b|inteligencia artificial/);
    for (const p of proyectosEn) for (const t of vistos(p)) expect(t, p.name).not.toMatch(/Claude|\bAI\b|artificial intelligence/i);
  });
  it('períodos', () => {
    const per = Object.fromEntries(proyectos.map((p) => [p.name, [p.desde, p.hasta]]));
    expect(per['Control de asistencia IoT']).toEqual(['2025-11', '2025-12']);
    expect(per['Reconocimiento facial']).toEqual(['2025-06', '2025-06']);
    expect(per.MaqinPro).toEqual(['2026-08', undefined]);
    expect(per['Corall-ERP']).toEqual(['2026-04', undefined]);
    expect(per.Comphill).toEqual(['2026-09', '2026-10']);
    expect(per['Totem Multimedia']).toEqual(['2026-02', '2026-04']);
    expect(per.CCAE).toEqual(['2026-03', '2026-03']);
    expect(per['Este sitio']).toEqual(['2026-11', undefined]);
  });
  it('MaqinPro: el equipo de hoy y el did sin "a mi cargo"', () => {
    expect(proyectos[0].did).not.toMatch(/mitad del proyecto/);
    expect(proyectos[0].did).toContain('Luis Hume');
    expect(proyectos[0].people.companeros.map((c) => c.name)).toEqual(['Luis Hume', 'Adrian Cisneros', 'Alfredo Guzman', 'Angelmauricio Oncoy']);
  });
});

describe('casa: portadas', () => {
  // Sin imagen, con el OK de Bryan: tarjeta con solo el título.
  const sinPortada = ['The Walking Dead', 'Game of Thrones'];
  it('cada juego, título y banda trae su portada', () => {
    for (const c of [...games, ...screens, ...bands]) {
      if (sinPortada.includes(c.title)) continue;
      expect(c.cover?.src, c.title).toBeTruthy();
    }
  });
  it('las dos sin portada siguen en la lista', () => {
    const titulos = screens.map((s) => s.title);
    for (const t of sinPortada) expect(titulos).toContain(t);
  });
  it('bandas y manuales', () => {
    expect(bands.map((b) => b.title)).toEqual(['Enjambre', 'Los Bunkers', 'Rio', 'Enanitos Verdes', 'Jamiroquai']);
    bands.forEach((b) => expect(b.sourceUrl).toMatch(/^https:\/\/open\.spotify\.com\/artist\//));
    expect(manuales).toHaveLength(2);
    manuales.forEach((m) => expect(m.sourceUrl).toMatch(/^https:\/\//));
  });
});
