// Dibuja un organigrama según IRAM 34.504: entegramas con nombre, código y dotación, líneas llenas de
// jerarquía, punteadas de asesoramiento, escala de niveles a la izquierda y recuadros de departamentalización.
import { NIVELES, codificar, dotacion, todas, ubicar } from '../organizacion/organigrama.js';

const NS = 'http://www.w3.org/2000/svg';
const W = 150, H = 66, COL = 166, FILA = 118, ESCALA = 96, TOPE = 100;
const el = (t, a = {}, ...hijos) => {
  const e = document.createElementNS(NS, t);
  for (const [k, v] of Object.entries(a)) if (v != null && v !== false) e.setAttribute(k, v);
  e.append(...hijos);
  return e;
};
const txt = (x, y, s, clase, extra = {}) => { const t = el('text', { x, y, class: clase, ...extra }); t.textContent = s; return t; };

// Parte el nombre en renglones de hasta 22 caracteres (máximo 3).
function renglones(s, max = 22) {
  const out = [];
  for (const p of s.split(' ')) {
    if (out.length && (out.at(-1) + ' ' + p).length <= max) out[out.length - 1] += ' ' + p;
    else out.push(p);
  }
  return out.slice(0, 3);
}

// opciones: { codigos, dotacion, deptos: bool, marcar: letra | null }
export function dibujarOrganigrama(empresa, { codigos = true, dotaciones = true, deptos = true, marcar = null } = {}) {
  const cod = codificar(empresa);
  const { pos, columnas } = ubicar(empresa);
  const xy = (u) => { const p = pos.get(u); return [ESCALA + p.x * COL + (COL - W) / 2, TOPE + p.y * FILA]; };
  const ancho = ESCALA + columnas * COL + 8, alto = TOPE + NIVELES.length * FILA;
  const svg = el('svg', { viewBox: `0 0 ${ancho} ${alto}`, width: ancho, height: alto, class: 'orga', role: 'img' });
  svg.append(el('title', {}, `Organigrama de ${empresa.nombre}`));

  // Escala de niveles
  const escala = el('g', { class: 'orga-niveles' });
  ['Cuerpos colegiados', ...NIVELES].forEach((n, i) => {
    const y = i ? TOPE + (i - 1) * FILA - 20 : 0;
    escala.append(el('line', { x1: 0, x2: ancho, y1: y, y2: y, class: 'orga-nivel__linea' }),
      txt(6, y + 16, i ? `${i}.º nivel` : '', 'orga-nivel__num'),
      ...renglones(n, 13).map((r, k) => txt(6, y + (i ? 32 : 16) + k * 13, r, 'orga-nivel__nombre')));
  });
  svg.append(escala);

  const lineas = el('g', { class: 'orga-lineas' }), cajas = el('g', { class: 'orga-cajas' });
  const caja = (x, y, nombre, codigo, dot, clase) => {
    const g = el('g', { class: clase });
    g.append(el('rect', { x, y, width: W, height: H, rx: 4 }), el('line', { x1: x, x2: x + W, y1: y + H - 20, y2: y + H - 20 }),
      el('line', { x1: x + W / 2, x2: x + W / 2, y1: y + H - 20, y2: y + H }));
    const rs = renglones(nombre);
    rs.forEach((r, k) => g.append(txt(x + W / 2, y + 15 + k * 13 + (3 - rs.length) * 6, r, 'orga-caja__nombre', { 'text-anchor': 'middle' })));
    if (codigo) g.append(txt(x + W / 4, y + H - 6, codigo, 'orga-caja__dato', { 'text-anchor': 'middle' }));
    if (dot != null) g.append(txt(x + (3 * W) / 4, y + H - 6, dot, 'orga-caja__dato', { 'text-anchor': 'middle' }));
    return g;
  };

  for (const u of todas(empresa.raiz)) {
    const [x, y] = xy(u);
    const staff = u.tipo !== 'linea';
    cajas.append(caja(x, y, u.nombre, codigos && cod.get(u), dotaciones && !staff ? dotacion(u) : null, `orga-caja${staff ? ' orga-caja--staff' : ''}`));
    for (const h of u.hijos || []) {
      const [hx, hy] = xy(h);
      if (h.tipo !== 'linea') lineas.append(el('path', { d: `M${x + W / 2} ${y + H}V${hy + H / 2}H${hx}`, class: 'orga-linea orga-linea--staff' }));
      else { const my = hy - 18; lineas.append(el('path', { d: `M${x + W / 2} ${y + H}V${my}H${hx + W / 2}V${hy}`, class: 'orga-linea' })); }
    }
  }
  // Cuerpos colegiados arriba de la gerencia general
  const [gx] = xy(empresa.raiz);
  (empresa.colegiados || []).forEach((c, i) => {
    const x = gx + i * (W + 16);
    cajas.append(caja(x, 6, c, codigos && cod.get(c), null, 'orga-caja orga-caja--colegiado'));
    if (!i) lineas.append(el('path', { d: `M${gx + W / 2} ${6 + H}V${TOPE}`, class: 'orga-linea' }));
  });

  // Departamentalizaciones: un recuadro punteado alrededor de las unidades agrupadas, con su letra
  if (deptos) {
    const g = el('g', { class: 'orga-deptos' });
    const porNombre = new Map(todas(empresa.raiz).map((u) => [u.nombre, u]));
    for (const [letra, , nombres] of empresa.departamentalizaciones || []) {
      const ps = nombres.map((n) => xy(porNombre.get(n)));
      const x0 = Math.min(...ps.map((p) => p[0])) - 7, x1 = Math.max(...ps.map((p) => p[0])) + W + 7;
      const y0 = Math.min(...ps.map((p) => p[1])) - 7, y1 = Math.max(...ps.map((p) => p[1])) + H + 7;
      const on = marcar === letra;
      g.append(el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, rx: 8, class: `orga-depto${on ? ' es-activo' : ''}`, 'data-letra': letra }),
        el('circle', { cx: x0 + 2, cy: y0 + 2, r: 11, class: `orga-depto__letra${on ? ' es-activo' : ''}` }),
        txt(x0 + 2, y0 + 6, letra, 'orga-depto__texto', { 'text-anchor': 'middle' }));
    }
    svg.append(lineas, cajas, g);
  } else svg.append(lineas, cajas);
  return svg;
}
