import { h } from '../ui/atomos/h.js';
import { texto } from '../ui/atomos/texto.js';
import { boton } from '../ui/atomos/controles.js';
import { JUEGOS, cargarJuego } from '../juegos/indice.js';
import { progreso } from '../nucleo/almacen.js';

const unidad = (u) => (u === 'final' ? 'Toda la materia' : `Unidad ${u}`);

export function vistaJuegos(raiz, _p, { almacen }) {
  document.title = 'Juegos · Modelando Ando';
  const mejores = almacen.leer().juegos || {};
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Juegos'),
      h('p', { class: 'pagina__bajada' }, 'Práctica rápida para reconocer conceptos, símbolos y criterios sin pensarlo dos veces. Cada juego guarda tu mejor puntaje en este navegador.')),
    h('ul', { class: 'catalogo__lista' }, Object.entries(JUEGOS).map(([id, j]) =>
      h('li', {}, h('a', { class: 'catalogo__item', href: `#/juego/${id}`, dataset: { unidad: j.unidad === 'final' ? 5 : j.unidad } },
        h('span', { class: 'catalogo__nombre' }, j.titulo),
        h('span', { class: 'catalogo__tps' }, `${unidad(j.unidad)}. ${j.resumen}`),
        mejores[id] && h('span', { class: 'chip chip--eje' }, `mejor: ${mejores[id]}`)))))));
}

export function vistaJuego(raiz, { id }, { almacen }) {
  let limpiar = null, vivo = true;
  cargarJuego(id).then((juego) => {
    if (!vivo) return;
    if (!juego) { raiz.append(h('p', { class: 'vacio' }, 'Ese juego no existe. Elegí uno de la lista.')); return; }
    document.title = `${juego.titulo} · Modelando Ando`;
    const area = h('div', { class: 'juego__area' });
    const empezar = () => {
      limpiar?.();
      area.replaceChildren();
      limpiar = juego.montar({
        area, h, texto, boton,
        terminar(puntaje, mensaje) {
          limpiar?.(); limpiar = null;
          const antes = almacen.leer().juegos?.[id] || 0;
          progreso.puntaje(almacen, id, puntaje);
          globalThis.gcEvento?.('juego', id);
          area.replaceChildren(h('div', { class: 'juego__fin', role: 'status' },
            h('p', { class: 'juego__puntaje' }, `${puntaje} puntos`),
            h('p', {}, mensaje, puntaje > antes ? ' Es tu mejor puntaje.' : ` Tu mejor puntaje es ${antes}.`),
            boton('Jugar otra vez', empezar, { variante: 'primario', icono: 'reiniciar' })));
        },
      }) || null;
    };
    raiz.append(h('div', { class: 'pagina juego', dataset: { unidad: juego.unidad === 'final' ? 5 : juego.unidad } },
      h('p', { class: 'modulo__contexto' }, h('a', { href: '#/juegos' }, 'Juegos')),
      h('h1', { class: 'pagina__titulo' }, juego.titulo),
      h('p', { class: 'pagina__bajada' }, juego.resumen),
      area));
    empezar();
  });
  return () => { vivo = false; limpiar?.(); };
}
