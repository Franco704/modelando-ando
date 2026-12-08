import { PROCESOS } from '../procesos/indice.js';

const r = String.raw;
// Hammer y Champy: 6 días de ciclo (jornadas de 8 h) con 90 minutos de trabajo real en 5 pasos.
const JORNADA = 8 * 60, CICLO = 6 * JORNADA, TRABAJO = 90, PASOS = 5;
const ESPERA = (CICLO - TRABAJO) / PASOS;
export const cicloAntes = (factor) => PASOS * ESPERA + TRABAJO / factor;
const horas = (min) => (min >= JORNADA ? `${(min / JORNADA).toFixed(1).replace('.', ',')} días` : `${(min / 60).toFixed(1).replace('.', ',')} h`);

export default {
  resumen: r`El caso de **IBM Credit**. A la izquierda, el proceso antes: cinco oficinas en serie. Probá "duplicar la productividad" de cada empleado y mirá cuánto baja el ciclo. Después pasá al proceso rediseñado.`,
  observa: [r`Casi todo el tiempo era **espera entre oficinas**: cada cruce de carril en el diagrama es un traspaso a una bandeja.`, r`Ir más rápido en cada tarea ahorra minutos; cambiar el **proceso** ahorra días.`],
  ancho: true,
  montar(m) {
    const { h } = m;
    let vista = 'antes', factor = 1;
    const marco = h('div'), barras = h('div', { class: 'ciclo' });
    const pintar = () => {
      const p = PROCESOS[`ibm-credit-${vista}`];
      marco.replaceChildren(h('p', { class: 'lab__ayuda' }, p.resumen), m.proceso(p).marco);
      const total = vista === 'antes' ? cicloAntes(factor) : 4 * 60;
      const trabajo = vista === 'antes' ? TRABAJO / factor : TRABAJO;
      barras.replaceChildren(h('div', { class: 'ciclo__barra', role: 'img', 'aria-label': `Trabajo ${Math.round(trabajo)} minutos de ${Math.round(total)}` },
        h('span', { class: 'ciclo__trabajo', style: `--v:${trabajo / CICLO}` }), h('span', { class: 'ciclo__espera', style: `--v:${(total - trabajo) / CICLO}` })),
        h('p', { class: 'ciclo__leyenda' }, h('span', { class: 'ciclo__muestra ciclo__muestra--trabajo' }), 'Trabajo real ', h('span', { class: 'ciclo__muestra ciclo__muestra--espera' }), 'Espera'));
      m.leer(m.dato('Ciclo', horas(total)), m.dato('Trabajo real', `${Math.round(trabajo)} min`), m.dato('Espera', `${Math.round(((total - trabajo) / total) * 100)} % del ciclo`),
        vista === 'despues' && m.dato('Volumen de operaciones', '× 100'));
    };
    const factorCtl = m.deslizador({ etiqueta: 'Productividad de cada empleado', min: 1, max: 4, paso: 1, valor: 1, formato: (v) => `× ${v}`, alCambiar: (v) => { factor = v; pintar(); } });
    m.vista.append(marco, barras);
    m.panel.append(m.selector({ etiqueta: 'Proceso', opciones: [['antes', 'Antes'], ['despues', 'Después']], valor: 'antes', alCambiar: (v) => { vista = v; factorCtl.hidden = v !== 'antes'; pintar(); } }), factorCtl);
    pintar();
  },
};
