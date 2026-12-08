// Dibuja un proceso BPMN en SVG: un pool con sus carriles, objetos de flujo con la notación estándar
// (eventos de borde fino/doble/grueso, tareas redondeadas, compuertas en rombo) y flujos de secuencia ortogonales.
// Devuelve el <svg> con .marcar(estado) para pintar los tokens del motor (src/procesos/motor.js).
import { salidas } from '../procesos/motor.js';

const NS = 'http://www.w3.org/2000/svg';
const W = 150, H = 108, CAB = 36;
const MEDIDA = { tarea: [60, 32], subproceso: [60, 32], inicio: [17, 17], fin: [17, 17], intermedio: [17, 17], xor: [23, 23], and: [23, 23], datos: [14, 18] };
let secuencia = 0;

const el = (tag, attrs = {}, ...hijos) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  e.append(...hijos.filter(Boolean));
  return e;
};

export const centro = (n) => [CAB + n.col * W + W / 2, n.carril * H + H / 2];
const esCompuerta = (n) => n.tipo === 'xor' || n.tipo === 'and';

// Parte el rótulo en renglones de ~15 letras sin cortar palabras.
export function renglones(texto, max = 15, tope = 3) {
  const lineas = [];
  for (const palabra of String(texto).split(/\s+/).filter(Boolean)) {
    const ult = lineas.at(-1);
    if (ult && (ult + ' ' + palabra).length <= max) lineas[lineas.length - 1] = ult + ' ' + palabra;
    else lineas.push(palabra);
  }
  if (lineas.length > tope) { lineas.length = tope; lineas[tope - 1] += '…'; }
  return lineas;
}

const texto = (x, y, lineas, clase, alto = 14, ancla = 'middle') =>
  el('text', { x, y: y - ((lineas.length - 1) * alto) / 2, class: clase, 'text-anchor': ancla, 'dominant-baseline': 'middle' },
    ...lineas.map((l, i) => { const t = el('tspan', { x, dy: i ? alto : 0 }); t.textContent = l; return t; }));

function figura(n) {
  const [x, y] = centro(n);
  const g = el('g', { class: `bpmn-nodo bpmn-${n.tipo}`, 'data-id': n.id, transform: `translate(${x} ${y})` });
  if (n.tipo === 'tarea' || n.tipo === 'subproceso') {
    g.append(el('rect', { x: -60, y: -32, width: 120, height: 64, rx: 11 }), texto(0, 0, renglones(n.texto), 'bpmn-rotulo'));
    if (n.tipo === 'subproceso') g.append(el('path', { d: 'M-7 24h14v-14h-14zM0 13v8M-4 17h8', class: 'bpmn-marca' }));
  } else if (n.tipo === 'inicio' || n.tipo === 'fin' || n.tipo === 'intermedio') {
    g.append(el('circle', { r: 17 }));
    if (n.tipo === 'intermedio') g.append(el('circle', { r: 13, class: 'bpmn-interior' }));
    if (n.texto) g.append(texto(0, 36, renglones(n.texto, 16, 2), 'bpmn-rotulo bpmn-rotulo--chico', 12));
  } else if (esCompuerta(n)) {
    g.append(el('path', { d: 'M0 -23L23 0L0 23L-23 0Z' }));
    g.append(el('path', { d: n.tipo === 'xor' ? 'M-7 -7L7 7M7 -7L-7 7' : 'M0 -10V10M-10 0H10', class: 'bpmn-marca' }));
    // La pregunta va arriba a la izquierda: arriba y abajo suelen salir flujos con su rótulo
    if (n.texto) g.append(texto(-14, -30, renglones(n.texto, 18, 2), 'bpmn-rotulo bpmn-rotulo--chico', 12, 'end'));
  } else if (n.tipo === 'datos') {
    g.append(el('path', { d: 'M-14 -18h20l8 8v28h-28zM6 -18v8h8' }));
    if (n.texto) g.append(texto(0, 30, renglones(n.texto, 14, 2), 'bpmn-rotulo bpmn-rotulo--chico', 12));
  }
  const titulo = el('title');
  titulo.textContent = `${{ inicio: 'Evento de inicio', fin: 'Evento de fin', intermedio: 'Evento intermedio', tarea: 'Tarea', subproceso: 'Subproceso', xor: 'Compuerta exclusiva', and: 'Compuerta paralela', datos: 'Objeto de datos' }[n.tipo]}${n.texto ? ': ' + n.texto : ''}`;
  g.prepend(titulo);
  return g;
}

// Camino ortogonal entre dos nodos y el punto donde va su rótulo.
export function ruta(a, b) {
  const [ax, ay] = centro(a), [bx, by] = centro(b);
  const [aw, ah] = MEDIDA[a.tipo], [bw, bh] = MEDIDA[b.tipo];
  const s = Math.sign(by - ay); // 1 si el destino está más abajo
  if (ay === by && bx > ax) return { d: `M${ax + aw} ${ay}H${bx - bw}`, rot: [ax + aw + 6, ay - 8] };
  if (ax === bx) return { d: `M${ax} ${ay + s * ah}V${by - s * bh}`, rot: [ax + 8, ay + s * (ah + 12)] };
  if (bx > ax) {
    if (esCompuerta(a)) return { d: `M${ax} ${ay + s * ah}V${by}H${bx - bw}`, rot: [ax + 8, ay + s * (ah + 12)] };
    if (esCompuerta(b)) return { d: `M${ax + aw} ${ay}H${bx}V${by - s * bh}`, rot: null };
    const mx = bx - W / 2;
    return { d: `M${ax + aw} ${ay}H${mx}V${by}H${bx - bw}`, rot: null };
  }
  // Hacia atrás: si cambia de carril entra por arriba o por abajo; si no, rodea por debajo
  if (ay !== by) return { d: `M${ax - aw} ${ay}H${bx}V${by - s * bh}`, rot: [ax - aw - 6, ay - 8] };
  const yb = ay + H * 0.44;
  return { d: `M${ax} ${ay + ah}V${yb}H${bx}V${by + bh}`, rot: [ax + 8, ay + ah + 12] };
}

export function dibujarProceso(p, { titulo = true } = {}) {
  const id = `bpmn-${++secuencia}`;
  const cols = Math.max(...p.nodos.map((n) => n.col)) + 1;
  const ancho = CAB + cols * W, alto = p.carriles.length * H;
  const svg = el('svg', { viewBox: `-2 -2 ${ancho + 4} ${alto + 4}`, width: ancho + 4, height: alto + 4, class: 'bpmn', role: 'img', 'aria-labelledby': `${id}-t` });
  const t = el('title', { id: `${id}-t` });
  t.textContent = `Diagrama BPMN: ${p.titulo}. Carriles: ${p.carriles.join(', ')}.`;
  svg.append(t, el('defs', {}, el('marker', { id: `${id}-f`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, el('path', { d: 'M0 1L10 5L0 9z', class: 'bpmn-punta' }))));

  // Pool y carriles
  const pool = el('g', { class: 'bpmn-pool' });
  p.carriles.forEach((c, i) => {
    pool.append(el('rect', { x: 0, y: i * H, width: ancho, height: H, class: 'bpmn-carril' }),
      el('rect', { x: 0, y: i * H, width: CAB, height: H, class: 'bpmn-cabecera' }));
    const lineas = renglones(c, 14, 2);
    const tx = el('text', { class: 'bpmn-carril__nombre', transform: `translate(${CAB / 2 + (lineas.length > 1 ? -6 : 0)} ${i * H + H / 2}) rotate(-90)`, 'text-anchor': 'middle', 'dominant-baseline': 'middle' },
      ...lineas.map((l, k) => { const s = el('tspan', { x: 0, dy: k ? 13 : 0 }); s.textContent = l; return s; }));
    pool.append(tx);
  });
  svg.append(pool);

  const porId = Object.fromEntries(p.nodos.map((n) => [n.id, n]));
  const flujos = el('g', { class: 'bpmn-flujos' });
  for (const [de, a, rot] of p.flujos) {
    const r = ruta(porId[de], porId[a]);
    flujos.append(el('path', { d: r.d, class: 'bpmn-flujo', 'data-f': `${de}>${a}`, 'marker-end': `url(#${id}-f)` }));
    if (rot) {
      const [x, y] = r.rot || centro(porId[de]);
      const tx = el('text', { x, y, class: 'bpmn-flujo__rotulo' });
      tx.textContent = rot;
      flujos.append(tx);
    }
  }
  for (const [tarea, dato] of p.asociaciones || []) {
    const [ax, ay] = centro(porId[tarea]), [bx, by] = centro(porId[dato]);
    flujos.append(el('path', { d: `M${ax} ${ay + Math.sign(by - ay || 1) * 32}L${bx} ${by - Math.sign(by - ay || 1) * 18}`, class: 'bpmn-asociacion' }));
  }
  svg.append(flujos, el('g', { class: 'bpmn-nodos' }, ...p.nodos.map(figura)));
  const capaTokens = el('g', { class: 'bpmn-tokens', 'aria-hidden': 'true' });
  svg.append(capaTokens);

  // Pinta el estado del motor: nodos con token, flujos ya recorridos y compuertas paralelas esperando
  svg.marcar = (estado) => {
    svg.querySelectorAll('.bpmn-nodo').forEach((g) => g.classList.toggle('es-activo', estado.tokens.includes(g.dataset.id)));
    const hechos = new Set(estado.recorridos);
    svg.querySelectorAll('.bpmn-flujo').forEach((f) => f.classList.toggle('es-recorrido', hechos.has(f.dataset.f)));
    const marcas = [...estado.tokens, ...Object.keys(estado.espera)].map((nid) => {
      const [x, y] = centro(porId[nid]);
      const enEspera = !estado.tokens.includes(nid);
      return el('circle', { r: enEspera ? 6 : 8, class: ['bpmn-token', enEspera && 'bpmn-token--espera'].filter(Boolean).join(' '), style: `transform: translate(${x + (porId[nid].tipo === 'tarea' ? 48 : 0)}px, ${y - (porId[nid].tipo === 'tarea' ? 24 : 0)}px)` });
    });
    capaTokens.replaceChildren(...marcas);
  };
  svg.salidasDe = (nid) => salidas(p, nid);
  svg.nodoEl = (nid) => svg.querySelector(`.bpmn-nodo[data-id="${nid}"]`);
  return svg;
}
