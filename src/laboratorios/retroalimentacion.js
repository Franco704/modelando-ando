// Termostato: medir, comparar con la meta, corregir. Sin retroalimentación la habitación se enfría hacia el exterior.
const NS = 'http://www.w3.org/2000/svg';

// Un paso de 1 minuto: pierde calor hacia afuera y gana si la caldera está prendida.
export function paso({ t, caldera }, { meta, exterior, retro }) {
  const prender = retro ? (t < meta - 0.5 ? true : t > meta + 0.5 ? false : caldera) : caldera;
  const nueva = t + (exterior - t) * 0.05 + (prender ? 1.2 : 0);
  return { t: nueva, caldera: prender };
}

export default {
  resumen: String.raw`Un termostato es el ejemplo clásico de **retroalimentación**: mide la temperatura (salida), la compara con la meta y prende o apaga la caldera (cambia la entrada). Mové la meta, el frío de afuera o cortá la retroalimentación.`,
  observa: [
    String.raw`Con retroalimentación la temperatura **oscila alrededor de la meta**: es homeostasis.`,
    String.raw`Sin retroalimentación el sistema no se corrige y termina igual que el exterior: el desorden gana (entropía).`,
  ],
  montar(m) {
    const { h } = m;
    const cfg = { meta: 21, exterior: 5, retro: true };
    let serie = [], estado = { t: 17, caldera: false }, reloj = null;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 600 260');
    svg.setAttribute('class', 'grafico');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Temperatura de la habitación minuto a minuto');
    const y = (t) => 240 - ((t + 5) / 35) * 220, x = (i) => 40 + i * 4;
    const dibujar = () => {
      const lineaMeta = `<line x1="40" x2="600" y1="${y(cfg.meta)}" y2="${y(cfg.meta)}" class="grafico__meta"/><text x="44" y="${y(cfg.meta) - 6}" class="grafico__rotulo">meta ${cfg.meta} °C</text>`;
      const ext = `<line x1="40" x2="600" y1="${y(cfg.exterior)}" y2="${y(cfg.exterior)}" class="grafico__guia"/><text x="44" y="${y(cfg.exterior) + 14}" class="grafico__rotulo">exterior ${cfg.exterior} °C</text>`;
      const ejes = [0, 10, 20, 30].map((t) => `<text x="4" y="${y(t) + 4}" class="grafico__eje">${t}°</text>`).join('');
      const pts = serie.map((s, i) => `${x(i)},${y(s.t)}`).join(' ');
      const prendida = serie.map((s, i) => (s.caldera ? `<rect x="${x(i)}" y="246" width="4" height="8" class="grafico__on"/>` : '')).join('');
      svg.innerHTML = ejes + ext + lineaMeta + `<polyline points="${pts}" class="grafico__serie"/>` + prendida;
      m.leer(m.dato('Temperatura', `${estado.t.toFixed(1)} °C`), m.dato('Desvío respecto de la meta', `${(estado.t - cfg.meta).toFixed(1)} °C`),
        m.dato('Caldera', estado.caldera ? 'prendida' : 'apagada'), m.dato('Ciclo', cfg.retro ? 'medir → comparar → corregir' : 'sin control: nadie mide'));
    };
    const tic = () => {
      estado = paso(estado, cfg);
      serie.push(estado);
      if (serie.length > 140) serie.shift();
      dibujar();
    };
    const reiniciar = () => { serie = [{ ...estado, t: 17 }]; estado = { t: 17, caldera: false }; dibujar(); };
    const correr = () => { clearInterval(reloj); reloj = setInterval(tic, matchMedia('(prefers-reduced-motion: reduce)').matches ? 400 : 120); };
    m.vista.append(h('div', { class: 'grafico__marco' }, svg, h('p', { class: 'grafico__leyenda' }, 'Cada punto es un minuto. Las marcas de abajo muestran cuándo está prendida la caldera.')));
    m.panel.append(
      m.deslizador({ etiqueta: 'Meta (°C)', min: 15, max: 26, paso: 1, valor: cfg.meta, formato: (v) => v, alCambiar: (v) => { cfg.meta = v; dibujar(); } }),
      m.deslizador({ etiqueta: 'Temperatura exterior (°C)', min: -5, max: 15, paso: 1, valor: cfg.exterior, formato: (v) => v, alCambiar: (v) => { cfg.exterior = v; dibujar(); } }),
      m.selector({ etiqueta: 'Retroalimentación', opciones: [['si', 'Con termostato'], ['no', 'Cortada']], valor: 'si', alCambiar: (v) => { cfg.retro = v === 'si'; if (!cfg.retro) estado.caldera = false; } }),
      h('div', { class: 'lab__acciones' }, m.boton('Pausa', () => clearInterval(reloj)), m.boton('Seguir', correr, { variante: 'primario' }), m.boton('Reiniciar', reiniciar)));
    reiniciar();
    correr();
    return () => clearInterval(reloj);
  },
};
