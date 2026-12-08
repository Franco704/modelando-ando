import { equilibrio, resultado } from '../economia/economia.js';

const r = String.raw;
const CASOS = {
  bolsas: { nombre: 'Bolsas (cuadernillo)', cf: 3500, p: 40, cv: 26, q: 800, max: 1000 },
  zapatillas: { nombre: 'Zapatillas (cuadernillo)', cf: 1000000, p: 50, cv: 30, q: 56000, max: 100000 },
  juguete: { nombre: 'Juguete Z (TP 2)', cf: 35000, p: 4000, cv: 2600, q: 40, max: 60 },
};
const $ = (x) => `$${Math.round(x).toLocaleString('es-AR')}`;

export default {
  resumen: r`El gráfico clásico del punto de equilibrio: la recta de **ventas** sale del origen; la de **costo total** arranca en los costos fijos. Donde se cruzan, ~V = CT~. Mové el precio, el costo variable, los fijos y las unidades vendidas.`,
  observa: [r`Subir el precio o bajar el costo variable agranda el **margen de contribución** y acerca el equilibrio.`, r`Si el precio no supera al costo variable, las rectas no se cruzan nunca: no hay equilibrio posible.`],
  montar(m) {
    const { h } = m;
    let c = { ...CASOS.bolsas };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 600 340');
    svg.setAttribute('class', 'grafico');
    svg.setAttribute('role', 'img');
    const controles = h('div', { class: 'pe__controles' });
    const pintar = () => {
      const eq = equilibrio(c), res = resultado(c, c.q);
      const qMax = c.max, vMax = Math.max(c.p * qMax, c.cf + c.cv * qMax) * 1.05;
      const X = (q) => 60 + (q / qMax) * 520, Y = (v) => 300 - (v / vMax) * 280;
      const linea = (v0, v1, clase) => `<line x1="${X(0)}" y1="${Y(v0)}" x2="${X(qMax)}" y2="${Y(v1)}" class="${clase}"/>`;
      let s = `<line x1="60" y1="300" x2="590" y2="300" class="grafico__eje-linea"/><line x1="60" y1="300" x2="60" y2="10" class="grafico__eje-linea"/>`;
      s += `<text x="590" y="326" text-anchor="end" class="grafico__eje">Unidades (Q)</text><text x="64" y="20" class="grafico__eje">$</text>`;
      s += linea(c.cf, c.cf, 'grafico__cf') + linea(c.cf, c.cf + c.cv * qMax, 'grafico__ct') + linea(0, c.p * qMax, 'grafico__v');
      s += `<text x="${X(qMax) - 4}" y="${Y(c.p * qMax) - 6}" text-anchor="end" class="grafico__rotulo">V = p·Q</text>`;
      s += `<text x="${X(qMax) - 4}" y="${Y(c.cf + c.cv * qMax) + 16}" text-anchor="end" class="grafico__rotulo">CT = CF + cv·Q</text>`;
      s += `<text x="${X(qMax) - 4}" y="${Y(c.cf) - 6}" text-anchor="end" class="grafico__rotulo">CF</text>`;
      if (eq && eq.q <= qMax) s += `<line x1="${X(eq.q)}" y1="${Y(eq.v)}" x2="${X(eq.q)}" y2="300" class="grafico__guia"/><circle cx="${X(eq.q)}" cy="${Y(eq.v)}" r="6" class="grafico__punto"/><text x="${X(eq.q)}" y="318" text-anchor="middle" class="grafico__eje">Qo = ${eq.q.toLocaleString('es-AR', { maximumFractionDigits: 1 })}</text>`;
      const qq = Math.min(c.q, qMax);
      s += `<line x1="${X(qq)}" y1="${Y(c.p * qq)}" x2="${X(qq)}" y2="${Y(c.cf + c.cv * qq)}" class="${res.ganancia >= 0 ? 'grafico__ganancia' : 'grafico__perdida'}"/>`;
      svg.innerHTML = s;
      svg.setAttribute('aria-label', eq ? `Punto de equilibrio en ${Math.round(eq.q)} unidades y ${$(eq.v)}` : 'Sin punto de equilibrio');
      m.leer(
        m.dato('Margen de contribución unitario', $(c.p - c.cv)),
        m.dato('Punto de equilibrio', eq ? `${eq.q.toLocaleString('es-AR', { maximumFractionDigits: 2 })} u · ${$(eq.v)}` : 'no existe (p ≤ cv)'),
        h('table', { class: 'tabla-datos tabla-datos--resultado' }, h('caption', {}, `Estado de resultados con ${c.q.toLocaleString('es-AR')} unidades`),
          h('tbody', {}, [['Ventas', res.ventas], ['− Costos variables', res.cvTotal], ['− Costos fijos', res.cf], [res.ganancia >= 0 ? 'Ganancia' : 'Pérdida', res.ganancia]].map(([k, v]) => h('tr', {}, h('th', { scope: 'row' }, k), h('td', {}, $(v))))))
      );
    };
    const armarControles = () => controles.replaceChildren(
      m.deslizador({ etiqueta: 'Precio (p)', min: 0, max: c.p * 2, paso: c.p / 100, valor: c.p, formato: $, alCambiar: (v) => { c.p = v; pintar(); } }),
      m.deslizador({ etiqueta: 'Costo variable unitario (cv)', min: 0, max: c.p * 1.5, paso: c.p / 100, valor: c.cv, formato: $, alCambiar: (v) => { c.cv = v; pintar(); } }),
      m.deslizador({ etiqueta: 'Costos fijos (CF)', min: 0, max: c.cf * 3, paso: c.cf / 100, valor: c.cf, formato: $, alCambiar: (v) => { c.cf = v; pintar(); } }),
      m.deslizador({ etiqueta: 'Unidades vendidas (Q)', min: 0, max: c.max, paso: c.max / 100, valor: c.q, formato: (v) => Math.round(v).toLocaleString('es-AR'), alCambiar: (v) => { c.q = v; pintar(); } }));
    m.vista.append(h('div', { class: 'grafico__marco' }, svg));
    m.panel.append(m.selector({ etiqueta: 'Ejemplo', opciones: Object.entries(CASOS).map(([k, x]) => [k, x.nombre]), valor: 'bolsas', alCambiar: (k) => { c = { ...CASOS[k] }; armarControles(); pintar(); } }), controles);
    armarControles();
    pintar();
  },
};
