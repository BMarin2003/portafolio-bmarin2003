import { describe, expect, it } from 'vitest';
import { esteSitio, proyectos } from '../src/data/site';
import { proyectosDe, proyectosDelArea } from '../src/lib/uso';

describe('proyectosDe', () => {
  it('lista en orden cronológico los proyectos que usaron la herramienta', () => {
    expect(proyectosDe('React', proyectos)).toEqual(['Totem Multimedia', 'CCAE', 'Corall-ERP', 'MaqinPro', 'Comphill']);
  });
  it('cada proyecto aparece una vez aunque tenga varias partes', () => {
    expect(proyectosDe('Bun / Elysia', proyectos)).toEqual(['Totem Multimedia', 'Corall-ERP', 'MaqinPro', 'Comphill']);
  });
  it('devuelve vacío si ningún proyecto la usó', () => {
    expect(proyectosDe('Playwright', proyectos)).toEqual(['MaqinPro']);
    expect(proyectosDe('Sentry', proyectos)).toEqual([]);
  });
});

describe('este sitio cuenta como un uso más', () => {
  const fuentes = [...proyectos, esteSitio];
  it('suma este sitio después de los proyectos de CorAll', () => {
    expect(proyectosDe('Vitest', fuentes)).toEqual(['Este sitio']);
    expect(proyectosDe('Cloudflare', fuentes)).toEqual(['Este sitio']);
    expect(proyectosDelArea(['Playwright', 'Vitest'], fuentes)).toEqual(['MaqinPro', 'Este sitio']);
  });
  it('solo declara herramientas que el repo usa', () => {
    expect(esteSitio.stack).toEqual(['Astro', 'Cloudflare', 'GitHub Actions', 'Vitest', 'Lighthouse']);
  });
  it('no cambia el conteo de las herramientas de CorAll', () => {
    expect(proyectosDe('React', fuentes)).toEqual(proyectosDe('React', proyectos));
  });
});

describe('proyectosDelArea', () => {
  it('une los proyectos de cada herramienta sin repetir', () => {
    expect(proyectosDelArea(['Drizzle', 'Playwright'], proyectos)).toEqual(['Corall-ERP', 'MaqinPro']);
  });
  it('vacío si ninguna herramienta tiene proyectos', () => {
    expect(proyectosDelArea(['Obsidian', 'Notion'], proyectos)).toEqual([]);
  });
});
