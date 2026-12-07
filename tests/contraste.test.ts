import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { proyectos } from '../src/data/site';

// Contraste WCAG 2.x: (L1 + 0,05) / (L2 + 0,05) con la luminancia relativa de sRGB.
const luz = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a: string, b: string) => {
  const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// Los tokens se leen del CSS, así un cambio de color vuelve a pasar por este test.
const css = (f: string) => readFileSync(new URL(`../src/styles/${f}`, import.meta.url), 'utf8');
const tk = Object.fromEntries([...css('global.css').matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
const cieloDia = css('puerta.css').match(/\.puerta-band \{[^}]*background: (#[0-9a-f]{6})/i)![1];
const cieloNoche = css('puerta.css').match(/\.puerta-noche \{[^}]*background: (#[0-9a-f]{6})/i)![1];
// Experiencia: el texto claro sobre los colores de cada app y la etiqueta UPAO salen del CSS; los colores de cada app, de los datos.
const sobreMarca = css('proyectos.css').match(/--sobre-marca:\s*(#[0-9a-f]{6})/i)![1];
const upao = css('proyectos.css').match(/--upao-texto:\s*(#[0-9a-f]{6})/i)![1];
const marcas = proyectos.flatMap((p) => (p.marca ? [[p.name, p.marca] as const] : []));
const marca = (nombre: string) => proyectos.find((p) => p.name === nombre)!.marca!;
const [apagado, papel, tinta] = ['apagado', 'papel', 'tinta'].map((v) => css('proyectos.css').match(new RegExp(`--${v}:\\s*(#[0-9a-f]{6})`, 'i'))![1]);
const fichaFondo = css('casa.css').match(/\.ficha-titulo \{[^}]*background: (#[0-9a-f]{6})/i)![1];

// [texto, fondo, dónde]. Todo texto del sitio es «normal» para AA (4,5:1), aunque haya títulos grandes.
const pares: [string, string, string][] = [
  ...(['text', 'text-2', 'muted', 'accent', 'accent-hover'] as const).flatMap((t) => [
    [tk[t], tk.bg, `${t} sobre bg`] as [string, string, string],
    [tk[t], tk.panel, `${t} sobre panel`] as [string, string, string],
  ]),
  [tk.bg, tk.accent, 'botón «la casa →»: bg sobre accent'],
  [tk.bg, tk['accent-hover'], 'botón con hover: bg sobre accent-hover'],
  // La franja de la puerta pasa de día a noche con el scroll: el texto se lee en los dos cielos.
  ...(['text', 'text-2', 'accent'] as const).flatMap((t) => [
    [tk[t], cieloDia, `puerta de día: ${t}`] as [string, string, string],
    [tk[t], cieloNoche, `puerta de noche: ${t}`] as [string, string, string],
  ]),
  [tk.text, fichaFondo, 'casa: tarjeta con título'],
  // Experiencia: texto claro y rótulos del cartel sobre el color de cada app; el rol y las cifras, sobre el bloque (--panel).
  ...marcas.flatMap(([n, m]) => [
    [sobreMarca, m.fondo, `${n}: texto sobre su color`] as [string, string, string],
    [m.textoAcento, m.fondo, `${n}: rótulos del cartel`] as [string, string, string],
    [m.textoAcento, tk.panel, `${n}: rol y cifras sobre el bloque`] as [string, string, string],
  ]),
  [upao, tk.bg, 'etiqueta UPAO sobre bg'],
  [upao, tk.panel, 'etiqueta UPAO sobre panel'],
  // Las escenas: rótulos sobre su fondo, la boleta de Corall-ERP y el «QR» de la garita de Comphill.
  [tk.muted, apagado, 'escenas: rótulos'],
  [tinta, papel, 'boleta: líneas'],
  [marca('Corall-ERP').fondo, papel, 'boleta: título con el color de la app'],
  [marca('Comphill').textoAcento, tk.line, 'garita: QR'],
];

describe('contraste AA de los tokens', () => {
  it.each(pares)('%s sobre %s (%s) llega a 4,5:1', (texto, fondo) => {
    expect(contraste(texto, fondo)).toBeGreaterThanOrEqual(4.5);
  });
  it('la fórmula da los valores de referencia', () => {
    expect(contraste('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contraste('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
  });
});
