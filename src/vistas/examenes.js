import { h } from '../ui/atomos/h.js';
import { texto } from '../ui/atomos/texto.js';
import { boton, chip } from '../ui/atomos/controles.js';
import { EXAMENES, examenPorId } from '../examenes/examenes.js';
import { moduloPorId } from '../temario/indice.js';

// Ítem de examen con la resolución oculta hasta que la pidas.
export function itemExamen(it, { abierto = false } = {}) {
  const m = moduloPorId(it.tema);
  const res = h('div', { class: 'item-examen__resolucion', hidden: !abierto },
    h('div', { class: 'prosa' }, texto(it.resolucion)),
    it.nota && h('div', { class: 'item-examen__nota prosa' }, texto(it.nota)));
  const ver = boton(abierto ? 'Ocultar resolución' : 'Ver resolución', () => {
    res.hidden = !res.hidden;
    ver.querySelector('span').textContent = res.hidden ? 'Ver resolución' : 'Ocultar resolución';
  });
  const cuerpo = [h('div', { class: 'item-examen__enunciado prosa' }, texto(it.enunciado)), ver, res];
  return h('article', { class: 'item-examen', id: `item-${it.n}`, dataset: { unidad: m?.unidad } },
    h('header', { class: 'item-examen__cabecera' },
      h('span', { class: 'item-examen__n' }, it.n),
      it.pide && chip(it.pide),
      m && h('a', { class: 'chip chip--eje', href: `#/modulo/${m.id}` }, m.titulo)),
    cuerpo,
    it.lab && h('a', { class: 'enlace-lab', href: `#/laboratorio/${it.lab}` }, 'Verlo en el laboratorio'));
}

const lista = (examenes) => h('ul', { class: 'lista-finales' }, examenes.map((e) =>
  h('li', {}, h('a', { class: 'lista-finales__item', href: `#/examen/${e.id}` },
    h('span', { class: 'lista-finales__fecha' }, e.nombre),
    h('span', { class: 'lista-finales__temas' }, temas(e))))));

const temas = (e) => {
  const ts = [...new Set(e.items.map((i) => moduloPorId(i.tema)?.titulo.toLowerCase()))];
  return `${e.items.length} ${e.items.length === 1 ? 'ejercicio' : 'ejercicios'}: ${ts.join(', ')}`;
};

export function vistaExamenes(raiz, { consulta }) {
  document.title = 'Final y TP resueltos · Modelando Ando';
  const grupo = (t) => EXAMENES.filter((e) => e.tipo === t);
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Final y trabajos prácticos resueltos'),
      h('div', { class: 'prosa pagina__bajada' }, texto('Transcriptos del material de la cátedra y resueltos punto por punto, con el laboratorio donde podés practicar cada uno. En el final se corrige que la metodología siga los cinco pasos en orden, que las clasificaciones estén **justificadas** y que el organigrama respete la norma IRAM.'))),
    h('section', { class: 'bloque', id: 'final', dataset: { unidad: 5 } },
      h('h2', { class: 'bloque__titulo' }, 'Final'),
      h('p', { class: 'bloque__bajada' }, 'Un caso de empresa y cinco ejercicios que recorren toda la materia: metodología sistémica, sistemas de información, clasificación de la organización, organigrama y BPMN.'),
      lista(grupo('final'))),
    h('section', { class: 'bloque', id: 'tp', dataset: { unidad: 2 } },
      h('h2', { class: 'bloque__titulo' }, 'Trabajos prácticos'),
      h('p', { class: 'bloque__bajada' }, 'El TP 1 (sistemas) y el TP 2 (organizaciones) de 2024, con el caso que te toca según tu comisión.'),
      lista(grupo('tp')))));
  const ancla = consulta.get('s');
  if (ancla) requestAnimationFrame(() => document.getElementById(ancla)?.scrollIntoView());
}

export function vistaExamen(raiz, { id, consulta }) {
  const e = examenPorId(id);
  if (!e) { raiz.append(h('p', { class: 'vacio' }, 'No encontré ese examen. Volvé a la lista de resueltos.')); return; }
  document.title = `${e.nombre} · Modelando Ando`;
  raiz.append(h('div', { class: 'pagina', dataset: { unidad: e.unidad } },
    h('p', { class: 'modulo__contexto' }, h('a', { href: '#/examenes' }, 'Final y TP resueltos')),
    h('h1', { class: 'pagina__titulo' }, e.nombre),
    e.detalle && h('p', { class: 'pagina__bajada' }, e.detalle),
    e.items.map((it) => itemExamen(it, { abierto: consulta.get('i') === it.n }))));
  const i = consulta.get('i');
  if (i) requestAnimationFrame(() => document.getElementById(`item-${i}`)?.scrollIntoView());
}
