import { h } from '../ui/atomos/h.js';
import { marcoLaboratorio } from '../ui/organismos/laboratorio.js';
import { LABORATORIOS, cargarLaboratorio } from '../laboratorios/indice.js';
import { MODULOS, UNIDADES, rotulo } from '../temario/indice.js';
import { progreso } from '../nucleo/almacen.js';

const modulosQueUsan = (id) => MODULOS.filter((m) => m.labs.includes(id));

export function vistaLaboratorios(raiz, _p, { almacen }) {
  document.title = 'Laboratorios · Modelando Ando';
  const hechos = almacen.leer().labs;
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Laboratorios'),
      h('p', { class: 'pagina__bajada' }, 'Diagramas de bloques, un termostato con retroalimentación, el punto de equilibrio, un Gantt con camino crítico, organigramas que se codifican solos y procesos BPMN por donde corre el token. Cambiá los datos y mirá qué pasa.')),
    UNIDADES.map((p) => h('section', { class: 'catalogo', dataset: { unidad: p.n } },
      h('h2', { class: 'catalogo__titulo' }, p.titulo),
      h('ul', { class: 'catalogo__lista' },
        Object.entries(LABORATORIOS).filter(([id]) => modulosQueUsan(id)[0]?.unidad === p.n).map(([id, l]) =>
          h('li', {}, h('a', { class: 'catalogo__item', href: `#/laboratorio/${id}` },
            h('span', { class: 'catalogo__nombre' }, l.titulo),
            h('span', { class: 'catalogo__tps' }, modulosQueUsan(id).map((m) => m.titulo).join(', ')),
            hechos[id] && h('span', { class: 'chip chip--eje' }, 'abierto')))))))));
}

export function vistaLaboratorio(raiz, { id }, { almacen }) {
  let marco = null, vivo = true;
  cargarLaboratorio(id).then((lab) => {
    if (!vivo) return;
    if (!lab) { raiz.append(h('p', { class: 'vacio' }, 'Ese laboratorio no existe. Elegí uno del catálogo.')); return; }
    document.title = `${lab.titulo} · Modelando Ando`;
    progreso.marcarLab(almacen, id);
    marco = marcoLaboratorio(lab);
    const mods = modulosQueUsan(id);
    raiz.append(h('div', { class: 'pagina pagina--ancha', dataset: { unidad: mods[0]?.unidad || 1 } },
      h('p', { class: 'modulo__contexto' }, h('a', { href: '#/laboratorios' }, 'Laboratorios')),
      marco,
      mods.length && h('p', { class: 'pagina__relacion' }, 'Se usa en ', mods.map((m, i) => [i ? ', ' : '', h('a', { href: `#/modulo/${m.id}?s=laboratorio` }, `${rotulo(m)}: ${m.titulo}`)]), '.')));
  });
  return () => { vivo = false; marco?.destruir(); };
}
