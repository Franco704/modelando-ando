import { PROCESOS } from '../procesos/indice.js';
import { validar } from '../procesos/motor.js';

const r = String.raw;
const TIPOS = [['inicio', 'Evento de inicio'], ['tarea', 'Tarea'], ['xor', 'Gateway exclusivo'], ['and', 'Gateway paralelo'], ['fin', 'Evento de fin'], ['datos', 'Objeto de datos']];
// Cada fragmento del relato del final apunta a un nodo del proceso resuelto.
const RELATO = [
  ['i', 'El usuario necesita operar en el espacio aéreo.'],
  ['t1', 'Envía una solicitud con el lugar, la fecha, los horarios y los detalles.'],
  ['d1', 'La solicitud, con las declaraciones juradas y los certificados.'],
  ['t2', 'El área de evaluación recibe y verifica la documentación.'],
  ['g1', '¿Está completa y correcta?'],
  ['t3', 'Si falta algo, el solicitante la corrige y la reenvía.'],
  ['t4', 'El área responsable analiza los requisitos de seguridad.'],
  ['g2', '¿Cumple los requisitos?'],
  ['t5', 'Si cumple, se coordina con el personal operativo y se autoriza.'],
  ['t6', 'Si no cumple, se rechaza indicando qué corregir.'],
  ['t7', 'Se comunica la decisión.'],
  ['f', 'El solicitante recibe la decisión.'],
];

export default {
  resumen: r`El ejercicio 5 del final: pasá el relato a BPMN. Para cada fragmento elegí **qué elemento es** y **en qué carril va**. Cada acierto aparece en el diagrama; al completarlo, se valida como en el examen.`,
  observa: [r`Las preguntas del relato ("¿cumple?") son **gateways**; las acciones, **tareas** con verbo y objeto.`, r`El carril es de **quien hace** la tarea. "Comunicar la decisión" lo hace EANA, no el solicitante.`],
  ancho: true,
  montar(m) {
    const { h } = m;
    const base = PROCESOS['espacio-aereo'];
    const hechos = new Set();
    const marco = h('div');
    const parcial = () => {
      const vis = new Set(hechos);
      if (vis.has('t5') && vis.has('t6')) vis.add('g3');
      const nodos = base.nodos.filter((n) => vis.has(n.id));
      return { ...base, nodos, flujos: base.flujos.filter(([a, b]) => vis.has(a) && vis.has(b)), asociaciones: (base.asociaciones || []).filter(([a, b]) => vis.has(a) && vis.has(b)) };
    };
    const pintar = () => {
      const p = parcial();
      marco.replaceChildren(p.nodos.length ? m.proceso(p).marco : h('p', { class: 'lab__ayuda' }, 'El diagrama se arma a medida que acertás.'));
      const completo = hechos.size === RELATO.length;
      m.leer(m.dato('Elementos ubicados', `${hechos.size} de ${RELATO.length}`),
        completo && (validar(p).length ? h('p', { class: 'es-err' }, validar(p).join(' ')) : h('p', { class: 'es-ok' }, 'Proceso completo y bien formado. Probalo en el ', h('a', { href: '#/laboratorio/simulador-bpmn' }, 'simulador'), '.')));
    };
    const filas = RELATO.map(([id, frase]) => {
      const n = base.nodos.find((x) => x.id === id);
      const tipo = h('select', { class: 'clasif__select', 'aria-label': `Elemento para: ${frase}` }, h('option', { value: '' }, 'Elemento…'), TIPOS.map(([v, t]) => h('option', { value: v }, t)));
      const carril = h('select', { class: 'clasif__select', 'aria-label': `Carril para: ${frase}` }, h('option', { value: '' }, 'Carril…'), base.carriles.map((c, k) => h('option', { value: k }, c)));
      const nota = h('div', { class: 'clasif__nota' });
      const fila = h('li', { class: 'clasif__fila clasif__fila--doble' }, h('span', { class: 'clasif__texto' }, frase), tipo, carril, nota);
      const ver = () => {
        if (!tipo.value || carril.value === '') return;
        const okT = tipo.value === n.tipo, okC = +carril.value === n.carril;
        fila.classList.toggle('es-ok', okT && okC); fila.classList.toggle('es-err', !(okT && okC));
        nota.textContent = okT && okC ? '' : [!okT && 'Revisá el tipo de elemento.', !okC && 'Revisá el carril: ¿quién lo hace?'].filter(Boolean).join(' ');
        if (okT && okC) hechos.add(id); else hechos.delete(id);
        pintar();
      };
      tipo.addEventListener('change', ver); carril.addEventListener('change', ver);
      return fila;
    });
    m.vista.append(marco, h('ol', { class: 'clasif__lista relato-pasos' }, filas));
    pintar();
  },
};
