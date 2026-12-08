import { h, svg, ICONOS } from '../atomos/h.js';
import { texto } from '../atomos/texto.js';
import * as controles from '../atomos/controles.js';
import { dibujarProceso } from '../../graficos/bpmn.js';

// Marco común de todo laboratorio (Template Method): el marco arma la estructura, maneja el ciclo de vida
// y libera lo que el laboratorio creó; cada laboratorio solo implementa montar(m).
// Contrato: { id, titulo, resumen, observa: [md], ancho?: bool, montar(m) -> (() => void)? }
// ancho: el laboratorio usa todo el ancho (un diagrama, un organigrama) y el panel va debajo.
// Punto decimal a coma solo con 1 o 2 decimales: así no rompe el separador de miles de es-AR ("$3.500")
export const coma = (v) => String(v).replace(/(\d)\.(\d{1,2})(?!\d)/g, '$1,$2');

export function marcoLaboratorio(lab, { compacto = false } = {}) {
  const vista = h('div', { class: 'lab__vista' });
  const panel = h('div', { class: 'lab__controles' });
  const lectura = h('div', { class: 'lab__lectura', 'aria-live': 'polite' });
  const raiz = h('section', { class: ['lab', compacto && 'lab--compacto'], 'aria-label': `Laboratorio: ${lab.titulo}` },
    !compacto && h('header', { class: 'lab__cabecera' },
      h('h3', { class: 'lab__titulo' }, svg(ICONOS.lab, { tam: 20 }), lab.titulo),
      lab.resumen && h('div', { class: 'prosa lab__resumen' }, texto(lab.resumen))),
    h('div', { class: ['lab__cuerpo', lab.ancho && 'lab__cuerpo--ancho'] },
      vista,
      h('div', { class: 'lab__panel' }, panel, lectura,
        lab.observa?.length && h('details', { class: 'lab__observa', open: !compacto },
          h('summary', {}, 'Qué observar'),
          h('ul', {}, lab.observa.map((o) => h('li', {}, texto(o))))))));

  const m = {
    vista, panel, h, texto, coma, ...controles,
    // Diagrama BPMN de un proceso, dentro de un marco con desplazamiento horizontal (en el celular no entra entero)
    proceso(p) { const svg = dibujarProceso(p); return { svg, marco: h('div', { class: 'lienzo-bpmn', tabindex: '0', role: 'group', 'aria-label': `Diagrama: ${p.titulo}. Deslizá para ver todo.` }, svg) }; },
    leer(...nodos) { lectura.replaceChildren(...nodos.flat().filter((x) => x != null && x !== false)); },
    dato(etiqueta, valor) { return h('div', { class: 'dato' }, h('span', { class: 'dato__etiqueta' }, etiqueta), h('span', { class: 'dato__valor' }, typeof valor === 'object' ? valor : coma(valor))); },
  };

  let limpiar = null;
  const montado = (async () => {
    try {
      limpiar = await lab.montar(m);
    } catch (e) {
      console.error(e);
      vista.replaceChildren(h('p', { class: 'lab__falla' }, 'Este laboratorio no pudo arrancar. Recargá la página; si sigue fallando, probá con otro navegador.'));
    }
  })();

  raiz.destruir = async () => {
    await montado;
    limpiar?.();
  };
  return raiz;
}
