import { clasificar } from './clasificar.js';

const r = String.raw;
const TIPOS = [['TPS', 'TPS (transacciones)'], ['MIS', 'MIS (información gerencial)'], ['DSS', 'DSS (apoyo a decisiones)'], ['ESS', 'ESS (apoyo a ejecutivos)'], ['KWS', 'De trabajo del conocimiento']];
const CASOS = [
  ['El sistema de cajas registra cada venta y descuenta el stock', 'TPS', 'Registra transacciones rutinarias: nivel operativo.'],
  ['El informe semanal de faltantes por góndola para el jefe de reposición', 'MIS', 'Resume datos de los TPS en un informe periódico.'],
  ['Un modelo que simula cuántas cajas abrir según los clientes esperados', 'DSS', 'Permite el "¿qué pasa si…?" para una decisión semiestructurada.'],
  ['Un tablero para el directorio con participación de mercado e inflación', 'ESS', 'Datos internos y externos para decisiones no estructuradas.'],
  ['El sistema que registra cada plan de vuelo en EANA', 'TPS', 'Transacciones de la operación diaria.'],
  ['El CMMS que programa y controla el mantenimiento de radares', ['MIS', 'TPS'], 'Registra órdenes de trabajo (TPS) e informa a los jefes para planificar (MIS): justificá.'],
  ['Las estaciones de diseño CAD de los ingenieros de infraestructura', 'KWS', 'Atienden a trabajadores del conocimiento que crean diseños nuevos.'],
  ['La liquidación mensual de sueldos', 'TPS', 'Proceso rutinario y estructurado.'],
];
const NIVEL = { TPS: 0, KWS: 0, MIS: 1, DSS: 1, ESS: 2 };

export default {
  resumen: r`Clasificá cada sistema según Laudon. La pirámide de la derecha muestra **qué nivel** de la organización atiende cada tipo y qué clase de decisiones apoya.`,
  observa: [r`Preguntate **quién lo usa** y **qué decide**: registrar es TPS, informar es MIS, simular es DSS y el tablero estratégico con datos externos es ESS.`, r`Algunos sistemas (como un ERP o un CMMS) atienden más de un nivel: lo que se evalúa es la justificación.`],
  montar(m) {
    const { h } = m;
    const niveles = [['Estratégico', 'ESS', 'no estructuradas'], ['Gerencial', 'MIS · DSS', 'estructuradas y semiestructuradas'], ['Operativo', 'TPS · conocimiento', 'transacciones rutinarias']];
    const piramide = h('div', { class: 'piramide', role: 'img', 'aria-label': 'Pirámide de sistemas de información' }, niveles.map(([n, s, d], i) =>
      h('div', { class: 'piramide__nivel', style: `--i:${i}`, dataset: { nivel: 2 - i } }, h('strong', {}, n), h('span', {}, s), h('small', {}, d))));
    m.vista.append(h('div', { class: 'lab__dos' },
      clasificar(m, { items: CASOS.map(([texto, ok, por]) => ({ texto, ok, por })), opciones: TIPOS, etiqueta: 'Sistema', columna: 'Tipo',
        alRevisar: () => {
          const usados = new Set([...m.vista.querySelectorAll('.clasif__select')].map((s) => NIVEL[s.value]).filter((x) => x != null));
          piramide.querySelectorAll('.piramide__nivel').forEach((n) => n.classList.toggle('es-activo', usados.has(+n.dataset.nivel)));
        } }),
      piramide));
  },
};
