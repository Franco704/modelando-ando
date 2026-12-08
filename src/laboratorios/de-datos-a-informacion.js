const r = String.raw;

// Un día de cajas de Fresco Market generado con una semilla fija: siempre los mismos "datos en bruto".
const PRODUCTOS = [['Yerba 1 kg', 3200], ['Leche 1 l', 1100], ['Pan lactal', 2300], ['Aceite 900 ml', 2900], ['Lavandina', 900], ['Gaseosa 2,25 l', 2600], ['Fideos 500 g', 1200]];
function datos() {
  let s = 7;
  const azar = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: 160 }, (_, i) => {
    const hora = 8 + Math.floor(azar() ** 0.8 * 13);
    const [prod, precio] = PRODUCTOS[Math.floor(azar() * PRODUCTOS.length)];
    return { ticket: 4500 + i, caja: 1 + Math.floor(azar() * 4), hora, prod, cant: 1 + Math.floor(azar() * 3), precio, pago: azar() < 0.4 ? 'Efectivo' : 'Tarjeta' };
  });
}
const PREGUNTAS = {
  producto: { titulo: '¿Qué producto vende más?', clave: (d) => d.prod, decision: 'Qué reponer primero y qué conviene poner en promoción.' },
  caja: { titulo: '¿Qué caja factura más?', clave: (d) => `Caja ${d.caja}`, decision: 'Si hay que redistribuir cajeros o revisar una caja lenta.' },
  hora: { titulo: '¿A qué hora hay más ventas?', clave: (d) => `${String(d.hora).padStart(2, '0')} h`, decision: 'Cuántas cajas abrir en cada franja horaria.' },
  pago: { titulo: '¿Cómo pagan los clientes?', clave: (d) => d.pago, decision: 'Cuántos POS hacen falta y cuánto efectivo dejar en caja.' },
};
const $ = (x) => `$${Math.round(x).toLocaleString('es-AR')}`;

export default {
  resumen: r`A la izquierda, **datos**: cada línea de ticket de un día en las cajas. Solos no dicen nada. Elegí una pregunta y el sistema los **procesa** (agrupa y suma) para devolver **información** útil para decidir.`,
  observa: [r`Los mismos datos dan información distinta según la pregunta: el procesamiento depende de **quién decide y qué necesita**.`, r`Es el ciclo de Laudon: entrada (los tickets), procesamiento (agrupar y sumar), salida (el gráfico) y la decisión que retroalimenta.`],
  montar(m) {
    const { h } = m;
    const filas = datos();
    let actual = 'producto';
    const info = h('div', { class: 'info' });
    const pintar = () => {
      const q = PREGUNTAS[actual], tot = new Map();
      for (const d of filas) tot.set(q.clave(d), (tot.get(q.clave(d)) || 0) + d.cant * d.precio);
      const orden = [...tot].sort((a, b) => (actual === 'hora' ? a[0].localeCompare(b[0]) : b[1] - a[1]));
      const max = Math.max(...tot.values());
      info.replaceChildren(h('h4', { class: 'subtitulo' }, q.titulo),
        h('ul', { class: 'barras-h' }, orden.map(([k, v]) => h('li', {}, h('span', { class: 'barras-h__k' }, k), h('span', { class: 'barras-h__barra', style: `--v:${v / max}` }), h('span', { class: 'barras-h__v' }, $(v))))),
        h('p', { class: 'info__decision' }, h('strong', {}, 'Para decidir: '), q.decision));
      m.leer(m.dato('Datos procesados', `${filas.length} líneas de ticket`), m.dato('Información', `${tot.size} valores resumidos`));
    };
    m.vista.append(h('div', { class: 'datos-info' },
      h('div', { class: 'tabla-desplazable tabla-desplazable--alta' }, h('table', { class: 'tabla-datos tabla-datos--chica' },
        h('caption', {}, 'Datos en bruto'),
        h('thead', {}, h('tr', {}, ['Ticket', 'Caja', 'Hora', 'Producto', 'Cant.', 'Pago'].map((x) => h('th', { scope: 'col' }, x)))),
        h('tbody', {}, filas.map((d) => h('tr', {}, h('td', {}, d.ticket), h('td', {}, d.caja), h('td', {}, `${d.hora} h`), h('td', {}, d.prod), h('td', {}, d.cant), h('td', {}, d.pago)))))),
      info));
    m.panel.append(m.selector({ etiqueta: 'Pregunta', opciones: Object.entries(PREGUNTAS).map(([k, q]) => [k, q.titulo]), valor: actual, alCambiar: (v) => { actual = v; pintar(); } }));
    pintar();
  },
};
