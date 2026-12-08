import { porHoraHombre, productividad } from '../economia/economia.js';

const r = String.raw;
// TP 2 de 2024, actividad 2: las cuatro semanas de Juguetes del Norte
const SEMANAS = [
  { valor: 112400, manoDeObra: 12735, materiales: 21041, otros: 8992 },
  { valor: 131000, manoDeObra: 14842, materiales: 24523, otros: 10480 },
  { valor: 109200, manoDeObra: 10603, materiales: 20442, otros: 8736 },
  { valor: 98100, manoDeObra: 9526, materiales: 18364, otros: 7848 },
];
const f2 = (x) => x.toFixed(2).replace('.', ',');
const miles = (x) => Math.round(x).toLocaleString('es-AR');

export default {
  resumen: r`Dos partes del **TP 2**. Arriba, la productividad del trabajo: cambiá la producción y las horas y compará con la situación inicial (40 operarios, 320.000 juguetes por mes). Abajo, la productividad total y parcial de las cuatro semanas.`,
  observa: [r`Si la producción y las horas-hombre suben en la **misma proporción**, la productividad no cambia: producir más no es ser más productivo.`, r`La semana con más producción no es la más productiva: mirá la semana 3.`],
  montar(m) {
    const { h } = m;
    const base = porHoraHombre(320000, 40, 8, 20);
    const st = { prod: 400000, pers: 50, horas: 8, dias: 20 };
    const comparacion = h('div', { class: 'comparar' });
    const pintar = () => {
      const p = porHoraHombre(st.prod, st.pers, st.horas, st.dias);
      const hh = st.pers * st.horas * st.dias;
      comparacion.replaceChildren(
        h('div', { class: 'comparar__col' }, h('span', { class: 'comparar__rotulo' }, 'Inicial'), h('span', { class: 'comparar__valor' }, f2(base)), h('span', {}, 'juguetes por hora-hombre'), h('span', { class: 'comparar__det' }, '320.000 / (40 × 8 × 20)')),
        h('div', { class: 'comparar__col' }, h('span', { class: 'comparar__rotulo' }, 'Nueva'), h('span', { class: ['comparar__valor', p > base + 1e-9 ? 'es-ok' : p < base - 1e-9 && 'es-err'] }, f2(p)), h('span', {}, 'juguetes por hora-hombre'), h('span', { class: 'comparar__det' }, `${miles(st.prod)} / ${miles(hh)}`)));
      m.leer(m.dato('Producción', `${((st.prod / 320000 - 1) * 100).toFixed(1)} % respecto de la inicial`), m.dato('Productividad', `${((p / base - 1) * 100).toFixed(1)} %`));
    };
    const tabla = h('table', { class: 'tabla-datos' },
      h('caption', {}, 'Productividad por semana (pesos producidos por peso de insumo)'),
      h('thead', {}, h('tr', {}, h('th', {}, ''), SEMANAS.map((_, i) => h('th', { scope: 'col' }, `Semana ${i + 1}`)))),
      h('tbody', {}, [['Total', 'total'], ['Mano de obra', 'manoDeObra'], ['Materiales', 'materiales'], ['Otros gastos', 'otros']].map(([n, k]) =>
        h('tr', {}, h('th', { scope: 'row' }, n), SEMANAS.map((s) => {
          const { valor, ...ins } = s;
          const x = productividad(valor, ins);
          return h('td', {}, f2(k === 'total' ? x.total : x.parciales[k]));
        })))));
    m.vista.append(comparacion, h('div', { class: 'tabla-desplazable' }, tabla));
    m.panel.append(
      m.deslizador({ etiqueta: 'Producción mensual', min: 200000, max: 500000, paso: 10000, valor: st.prod, formato: miles, alCambiar: (v) => { st.prod = v; pintar(); } }),
      m.deslizador({ etiqueta: 'Operarios', min: 20, max: 80, paso: 1, valor: st.pers, formato: (v) => v, alCambiar: (v) => { st.pers = v; pintar(); } }),
      m.deslizador({ etiqueta: 'Horas por día', min: 4, max: 12, paso: 1, valor: st.horas, formato: (v) => v, alCambiar: (v) => { st.horas = v; pintar(); } }),
      m.deslizador({ etiqueta: 'Días por mes', min: 15, max: 26, paso: 1, valor: st.dias, formato: (v) => v, alCambiar: (v) => { st.dias = v; pintar(); } }));
    pintar();
  },
};
