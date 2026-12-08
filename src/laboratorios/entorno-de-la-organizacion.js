import { clasificar } from './clasificar.js';

const r = String.raw;
const NIVEL = [['interno', 'Contexto interno'], ['competitivo', 'Ambiente competitivo'], ['macro', 'Macroambiente']];
const FACTORES = [
  ['Los controladores de tránsito aéreo', 'interno'], ['Los radares y el sistema de vigilancia', 'interno'], ['La gerencia de Administración y Finanzas', 'interno'],
  ['Las aerolíneas que usan el servicio', 'competitivo', 'Son los clientes.'], ['Los proveedores de radares y repuestos', 'competitivo'],
  ['La ANAC, que regula la aviación civil', 'competitivo', 'Es un regulador específico del sector; también se acepta como político-legal.', ['competitivo', 'macro']],
  ['Las normas internacionales de la OACI', 'macro', 'Sistema político-legal.'], ['El tipo de cambio para importar equipos', 'macro', 'Sistema económico.'],
  ['Las tormentas y la ceniza volcánica', 'macro', 'Medio ambiente natural.'], ['La aparición de drones de uso civil', 'macro', 'Tecnología y sociocultural.'],
];
const TIPOS = {
  'simple-estable': ['Tipo I: simple y estable', 'Estructuras burocráticas y mecanicistas, tareas repetitivas, mucha perfección técnica; le cuesta ver el cambio.', 'Ensambladora de automóviles'],
  'simple-dinamico': ['Tipo II: simple y dinámico', 'Sin procedimientos rígidos, comparte visión y valores, enfoque humanista, centralizada.', 'Instituto de investigación'],
  'complejo-estable': ['Tipo III: complejo y estable', 'Burocracia media, inflexible al cambio, depende de la experiencia de sus miembros, descentralizada.', 'Compañía aseguradora'],
  'complejo-dinamico': ['Tipo IV: complejo y dinámico', 'Interacción constante, fuertes valores compartidos, pequeñas unidades adaptables, muy descentralizada.', 'Consultora'],
};

export default {
  resumen: r`Dos herramientas del entorno. Primero, ubicá factores de **EANA** en el contexto interno, el ambiente competitivo o el macroambiente (ejercicio 2 del final). Después, ubicá una organización según la **complejidad** y el **dinamismo** de su entorno.`,
  observa: [r`El macroambiente afecta a **todas** las organizaciones del país; el ambiente competitivo, a las que interactúan con esta en particular.`, r`Cuanto más complejo y dinámico el entorno, más descentralizada y flexible tiende a ser la estructura.`],
  ancho: true,
  montar(m) {
    const { h } = m;
    let cx = 'simple', din = 'estable';
    const caja = h('div', { class: 'cuadrante' });
    const pintar = () => {
      const [t, desc, ej] = TIPOS[`${cx}-${din}`];
      caja.replaceChildren(...['simple-estable', 'simple-dinamico', 'complejo-estable', 'complejo-dinamico'].map((k) =>
        h('div', { class: ['cuadrante__celda', k === `${cx}-${din}` && 'es-activo'] }, TIPOS[k][0])));
      m.leer(m.dato('Entorno', t), h('p', {}, desc), m.dato('Ejemplo', ej));
    };
    m.vista.append(
      h('h4', { class: 'subtitulo' }, 'Contexto de EANA'),
      clasificar(m, { items: FACTORES.map(([texto, ok, por, acepta]) => ({ texto, ok: acepta || ok, por })), opciones: NIVEL, etiqueta: 'Factor', columna: 'Dónde está' }),
      h('h4', { class: 'subtitulo' }, 'Los cuatro tipos de entorno'), caja);
    m.panel.append(
      m.selector({ etiqueta: 'Complejidad', opciones: [['simple', 'Simple'], ['complejo', 'Complejo']], valor: cx, alCambiar: (v) => { cx = v; pintar(); } }),
      m.selector({ etiqueta: 'Dinamismo', opciones: [['estable', 'Estable'], ['dinamico', 'Dinámico']], valor: din, alCambiar: (v) => { din = v; pintar(); } }));
    pintar();
  },
};
