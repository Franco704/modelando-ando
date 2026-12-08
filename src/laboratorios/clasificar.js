// Tabla de clasificación que comparten varios laboratorios: cada fila es un elemento con un desplegable;
// "Revisar" marca aciertos y errores y muestra el porqué. No es un laboratorio (no está en el registro).
// items: [{ texto, ok: valor | [valores aceptados], por? }], opciones: [[valor, etiqueta]]
export const acepta = (item, v) => [].concat(item.ok).includes(v);

export function clasificar(m, { items, opciones, etiqueta = 'Elemento', columna = 'Clasificación', alRevisar }) {
  const { h } = m;
  const filas = items.map((it) => {
    const sel = h('select', { class: 'clasif__select', 'aria-label': `${columna} de: ${it.texto}` },
      h('option', { value: '' }, 'Elegí…'), opciones.map(([v, t]) => h('option', { value: v }, t)));
    const nota = h('div', { class: 'clasif__nota', 'aria-live': 'polite' });
    const fila = h('li', { class: 'clasif__fila' }, h('span', { class: 'clasif__texto' }, it.texto), sel, nota);
    sel.addEventListener('change', () => { fila.classList.remove('es-ok', 'es-err'); nota.replaceChildren(); });
    return { it, sel, nota, fila };
  });
  const resultado = h('p', { class: 'clasif__resultado', 'aria-live': 'polite' });
  const revisar = () => {
    let bien = 0;
    for (const f of filas) {
      const ok = acepta(f.it, f.sel.value);
      bien += ok;
      f.fila.classList.toggle('es-ok', ok);
      f.fila.classList.toggle('es-err', !ok);
      const correcta = opciones.filter(([v]) => acepta(f.it, v)).map(([, t]) => t).join(' o ');
      f.nota.replaceChildren(ok ? '' : `Es: ${correcta}. `, f.it.por || '');
    }
    resultado.textContent = `${bien} de ${filas.length} bien.`;
    alRevisar?.(bien, filas.length);
  };
  const reiniciar = () => filas.forEach((f) => { f.sel.value = ''; f.sel.dispatchEvent(new Event('change')); resultado.textContent = ''; });
  return h('div', { class: 'clasif' },
    h('div', { class: 'clasif__cabecera' }, h('span', {}, etiqueta), h('span', {}, columna)),
    h('ul', { class: 'clasif__lista' }, filas.map((f) => f.fila)),
    h('div', { class: 'clasif__acciones' }, m.boton('Revisar', revisar, { variante: 'primario' }), m.boton('Borrar', reiniciar)),
    resultado);
}
