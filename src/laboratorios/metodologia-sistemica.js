import { clasificar } from './clasificar.js';

const r = String.raw;

// TP 1 de 2024: el mismo supermercado con cuatro objetivos de análisis (uno por comisión). Cambia la frontera.
const PROCESOS = ['Atención al cliente', 'Línea de cajas', 'Reposición de góndolas', 'Depósito y control de existencias', 'Compras a proveedores', 'Gerenciamiento (presupuestos e informes)', 'Emisoras de tarjetas', 'Proveedores'];
const OBJETIVOS = {
  a: { texto: 'Conocer posibles cuellos de botella o ineficiencias que estén retrasando el proceso de atención al cliente', adentro: [0, 1, 2],
    objetivo: 'Reducir el tiempo de espera en la línea de cajas', criterio: 'que el promedio de espera baje de 5 minutos en los próximos 3 meses' },
  b: { texto: 'Conocer las posibles mejoras en la gestión de existencias o inventario', adentro: [2, 3, 4],
    objetivo: 'Reducir los faltantes en góndola y los productos vencidos', criterio: 'menos del 2 % de faltantes por semana durante el próximo semestre' },
  c: { texto: 'Mejorar la experiencia de compra del cliente y su fidelización con el supermercado', adentro: [0, 1, 2],
    objetivo: 'Aumentar la cantidad de clientes que vuelven a comprar', criterio: 'que los clientes frecuentes crezcan un 15 % en un año' },
  d: { texto: 'Analizar la información de control de existencias por parte de la gerencia, como parte fundamental para la toma de decisiones', adentro: [2, 3, 5],
    objetivo: 'Que la gerencia tenga información diaria y confiable de las existencias', criterio: 'diferencias menores al 1 % entre el stock del sistema y el conteo físico, con un informe antes de las 9 h de cada día hábil, en el próximo trimestre' },
};

export default {
  resumen: r`El TP 1 analiza **el mismo supermercado** con cuatro objetivos de análisis distintos. Elegí uno y decidí qué procesos quedan **dentro de la frontera** (paso 2). Después mirá el objetivo del sistema y la función criterio (paso 5).`,
  observa: [
    r`La frontera **cambia con el objetivo**: el depósito es central para el inventario y casi irrelevante para la espera en cajas.`,
    r`Las emisoras de tarjetas y los proveedores nunca quedan adentro: el súper no puede modificarlos (la pregunta de Levaggi).`,
  ],
  montar(m) {
    const { h } = m;
    let actual = 'a';
    const armar = () => {
      const o = OBJETIVOS[actual];
      m.vista.replaceChildren(
        h('ol', { class: 'pasos-metodo' },
          h('li', {}, h('strong', {}, 'Objetivo de análisis. '), o.texto + '.'),
          h('li', {}, h('strong', {}, 'Frontera. '), '¿Cada proceso queda adentro del sistema o en el entorno?',
            clasificar(m, {
              items: PROCESOS.map((texto, i) => ({ texto, ok: o.adentro.includes(i) ? 'adentro' : 'entorno',
                por: i >= 6 ? 'No se puede modificar desde el súper.' : o.adentro.includes(i) ? 'Influye directamente en el objetivo.' : 'No aporta al objetivo de análisis.' })),
              opciones: [['adentro', 'Dentro de la frontera'], ['entorno', 'Entorno']], etiqueta: 'Proceso', columna: '¿Dónde va?',
            })),
          h('li', {}, h('strong', {}, 'Parámetros. '), 'Entradas, función proceso (subsistemas con misión, actividades y tareas), salidas, retroalimentación y entorno de lo que quedó adentro.'),
          h('li', {}, h('strong', {}, 'Representación. '), 'El diagrama de bloques con los subsistemas elegidos.'),
          h('li', {}, h('strong', {}, 'Objetivo del sistema y función criterio. '),
            h('details', { class: 'pasos-metodo__ver' }, h('summary', {}, 'Ver una respuesta posible'),
              h('p', {}, h('em', {}, 'Objetivo: '), o.objetivo + '.'), h('p', {}, h('em', {}, 'Función criterio: '), o.criterio + '.')))));
    };
    m.panel.append(m.selector({ etiqueta: 'Objetivo (comisión)', opciones: Object.keys(OBJETIVOS).map((k) => [k, `Objetivo ${k}`]), valor: actual, alCambiar: (v) => { actual = v; armar(); } }));
    m.leer(m.dato('Sistema', 'Supermercado Fresco Market'), m.dato('Fuente', 'TP 1 de 2024'));
    armar();
  },
};
