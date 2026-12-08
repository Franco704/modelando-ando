import { PROCESOS } from '../procesos/indice.js';
import { iniciar, avanzar, decisiones, salidas, nodo } from '../procesos/motor.js';

const r = String.raw;
const LISTA = ['espacio-aereo', 'cobro-en-caja', 'pedido-mayorista'];

export default {
  resumen: r`Hacé correr el **token** por un proceso BPMN. En cada gateway exclusivo elegís el camino; en un paralelo el token se divide y el que une **espera** a que lleguen todos. Cada paso queda anotado.`,
  observa: [r`Un **XOR** deja pasar un solo token por la salida elegida; un **AND** que divide crea uno por salida.`, r`El proceso termina cuando no queda ningún token: puede haber más de un evento de fin.`],
  ancho: true,
  montar(m) {
    const { h } = m;
    let p, svg, e, elegidas = {}, reloj = null;
    const marco = h('div');
    const bitacora = h('ol', { class: 'bitacora', 'aria-live': 'polite' });
    const eleccion = h('div', { class: 'eleccion' });
    const nombre = (id) => nodo(p, id).texto || { xor: 'gateway exclusivo', and: 'gateway paralelo' }[nodo(p, id).tipo] || id;
    const pendientes = () => decisiones(p, e).filter((id) => elegidas[id] == null);
    const pintar = () => {
      svg.marcar(e);
      const pend = pendientes();
      eleccion.replaceChildren(...pend.map((id) => h('div', { class: 'eleccion__grupo' }, h('p', {}, h('strong', {}, nombre(id))),
        h('div', { class: 'eleccion__botones' }, salidas(p, id).map((f, k) => m.boton(f[2] || nodo(p, f[1]).texto, () => { elegidas[id] = k; pintar(); }, { variante: 'primario' }))))));
      m.leer(m.dato('Paso', e.paso), m.dato('Tokens', e.tokens.map(nombre).join(', ') || '—'),
        Object.keys(e.espera).length && m.dato('Esperando en un AND', Object.entries(e.espera).map(([id, k]) => `${nombre(id)} (${k})`).join(', ')),
        e.terminado && h('p', { class: 'es-ok' }, 'El proceso terminó.'));
    };
    const paso = () => {
      if (e.terminado) { clearInterval(reloj); return; }
      if (pendientes().length) { clearInterval(reloj); eleccion.querySelector('button')?.focus(); return; }
      const antes = e.tokens;
      e = avanzar(p, e, (id) => elegidas[id]);
      antes.forEach((id) => delete elegidas[id]);
      bitacora.append(h('li', {}, e.tokens.length ? `Token en: ${e.tokens.map(nombre).join(' y ')}` : 'Fin del proceso'));
      pintar();
    };
    const reiniciar = () => {
      clearInterval(reloj);
      e = iniciar(p); elegidas = {};
      bitacora.replaceChildren(h('li', {}, `Token en: ${e.tokens.map(nombre).join(', ')}`));
      pintar();
    };
    const cargar = (id) => {
      p = PROCESOS[id];
      const d = m.proceso(p);
      svg = d.svg;
      marco.replaceChildren(h('p', { class: 'lab__ayuda' }, p.resumen), d.marco);
      reiniciar();
    };
    m.vista.append(marco, eleccion, h('details', { class: 'bitacora__marco', open: true }, h('summary', {}, 'Recorrido'), bitacora));
    m.panel.append(
      m.selector({ etiqueta: 'Proceso', opciones: LISTA.map((k) => [k, PROCESOS[k].titulo]), valor: LISTA[0], alCambiar: cargar }),
      h('div', { class: 'lab__acciones' },
        m.boton('Paso', paso, { variante: 'primario' }),
        m.boton('Automático', () => { clearInterval(reloj); reloj = setInterval(paso, 900); }),
        m.boton('Reiniciar', reiniciar)));
    cargar(LISTA[0]);
    return () => clearInterval(reloj);
  },
};
