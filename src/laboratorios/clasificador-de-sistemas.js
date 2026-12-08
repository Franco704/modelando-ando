const r = String.raw;

// Cinco criterios del TP 1 aplicados a sistemas de ejemplo del cuadernillo.
const CRITERIOS = [
  ['elementos', 'Según sus elementos', [['concreto', 'Concreto'], ['abstracto', 'Abstracto']]],
  ['contexto', 'Según el contexto', [['abierto', 'Abierto'], ['cerrado', 'Cerrado']]],
  ['comportamiento', 'Según su comportamiento (Beer)', [['ds', 'Determinístico simple'], ['dc', 'Determinístico complejo'], ['ps', 'Probabilístico simple'], ['pc', 'Probabilístico complejo']]],
  ['control', 'Según el grado de control', [['lineal', 'Lineal'], ['estable', 'Estable']]],
  ['origen', 'Según su origen', [['natural', 'Natural'], ['artificial', 'Artificial']]],
];
const SISTEMAS = {
  super: { nombre: 'Un supermercado', r: { elementos: 'concreto', contexto: 'abierto', comportamiento: 'pc', control: 'estable', origen: 'artificial' },
    por: 'Tiene instalaciones y personas; intercambia con clientes y proveedores; no se puede predecir cuántos clientes llegan; se ajusta a la demanda; lo crearon personas.' },
  reloj: { nombre: 'Un reloj mecánico', r: { elementos: 'concreto', contexto: 'cerrado', comportamiento: 'dc', control: 'lineal', origen: 'artificial' },
    por: 'Es el ejemplo de sistema "cerrado": rígido y programado. Mecanismo complicado pero predecible, que repite siempre el mismo ciclo.' },
  moneda: { nombre: 'Tirar una moneda', r: { elementos: 'concreto', contexto: 'abierto', comportamiento: 'ps', control: 'lineal', origen: 'artificial' },
    por: 'Pocos elementos y resultado impredecible. (El contexto y el control se discuten: lo importante es justificar.)', acepta: { contexto: ['abierto', 'cerrado'] } },
  rio: { nombre: 'Un río', r: { elementos: 'concreto', contexto: 'abierto', comportamiento: 'pc', control: 'estable', origen: 'natural' },
    por: 'Recibe agua y sedimentos y los entrega al mar; su caudal solo se estima; se adapta a lluvias y sequías.' },
  calculadora: { nombre: 'Una calculadora', r: { elementos: 'concreto', contexto: 'abierto', comportamiento: 'dc', control: 'lineal', origen: 'artificial' },
    por: 'Recibe teclas y energía, devuelve resultados; si no hace lo esperado "funciona mal": es predecible.' },
  software: { nombre: 'Un programa de facturación', r: { elementos: 'abstracto', contexto: 'abierto', comportamiento: 'dc', control: 'lineal', origen: 'artificial' },
    por: 'El software es abstracto (el hardware sería concreto). Recibe datos y emite facturas siguiendo reglas fijas.' },
  termostato: { nombre: 'Un termostato', r: { elementos: 'concreto', contexto: 'abierto', comportamiento: 'ds', control: 'lineal', origen: 'artificial' },
    por: 'El ejemplo del cuadernillo de grado de control lineal: repite el ciclo prender/apagar.' },
  familia: { nombre: 'Una familia', r: { elementos: 'concreto', contexto: 'abierto', comportamiento: 'pc', control: 'estable', origen: 'artificial' },
    por: 'Es un sistema social (los vivientes en grupo pueden verse como naturales; la cátedra ubica a los sociales entre los artificiales).', acepta: { origen: ['artificial', 'natural'] } },
};

export default {
  resumen: r`Elegí un sistema y clasificalo con los **cinco criterios** del TP 1. Después revisá: cada respuesta trae su justificación, que es lo que se evalúa.`,
  observa: [r`Casi todas las organizaciones son **abiertas, probabilísticas complejas y estables**.`, r`"Cerrado" se usa para los sistemas rígidos y programados: en la realidad ningún sistema es totalmente cerrado.`],
  montar(m) {
    const { h } = m;
    let actual = 'super';
    const armar = () => {
      const s = SISTEMAS[actual];
      const sels = CRITERIOS.map(([k, etiqueta, ops]) => {
        const sel = h('select', { class: 'clasif__select', 'aria-label': etiqueta }, h('option', { value: '' }, 'Elegí…'), ops.map(([v, t]) => h('option', { value: v }, t)));
        return { k, sel, fila: h('li', { class: 'clasif__fila' }, h('span', { class: 'clasif__texto' }, etiqueta), sel) };
      });
      const nota = h('div', { class: 'nota', hidden: true });
      const revisar = () => {
        let bien = 0;
        for (const { k, sel, fila } of sels) {
          const ok = (s.acepta?.[k] || [s.r[k]]).includes(sel.value);
          bien += ok;
          fila.classList.toggle('es-ok', ok); fila.classList.toggle('es-err', !ok);
        }
        nota.hidden = false;
        nota.replaceChildren(h('p', {}, h('strong', {}, `${bien} de 5. `), s.por));
      };
      m.vista.replaceChildren(h('div', { class: 'clasif' }, h('h4', { class: 'subtitulo' }, s.nombre), h('ul', { class: 'clasif__lista' }, sels.map((x) => x.fila)),
        h('div', { class: 'clasif__acciones' }, m.boton('Revisar', revisar, { variante: 'primario' }))), nota);
    };
    m.panel.append(m.selector({ etiqueta: 'Sistema', opciones: Object.entries(SISTEMAS).map(([k, s]) => [k, s.nombre]), valor: actual, alCambiar: (v) => { actual = v; armar(); } }));
    armar();
  },
};
