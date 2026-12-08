import { h, svg, ICONOS } from '../ui/atomos/h.js';
import { filaModulo } from '../ui/moleculas/moleculas.js';
import { UNIDADES, MODULOS, modulosDe } from '../temario/indice.js';
import { EXAMENES } from '../examenes/examenes.js';
import { PROCESOS } from '../procesos/indice.js';
import { iniciar, avanzar } from '../procesos/motor.js';
import { dibujarProceso } from '../graficos/bpmn.js';
import { OTRAS_GUIAS } from '../estudio/otras-guias.js';

const enlaceBoton = (href, texto, variante = 'primario', icono = null) =>
  h('a', { class: `boton boton--${variante}`, href }, icono && svg(ICONOS[icono], { tam: 18 }), h('span', {}, texto));

// Portada: el proceso del final (EANA) con un token que lo recorre solo. En cada vuelta toma
// otro camino de los gateways, así se ven el rechazo, la corrección y la aprobación.
function portada(s) {
  const p = PROCESOS['espacio-aereo'];
  const dibujo = dibujarProceso(p);
  const pie = h('figcaption', { class: 'portada__pie', 'aria-live': 'off' });
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let vuelta = 0, corregida = false, e = iniciar(p), reloj = null;
  // Después de corregir, la documentación ya está completa: si no, el ciclo no terminaría nunca
  const elegir = (id) => ({ g1: vuelta % 3 === 1 && !corregida ? 1 : 0, g2: vuelta % 3 === 2 ? 1 : 0 }[id] ?? 0);
  const tic = () => {
    if (e.terminado) { vuelta++; corregida = false; e = iniciar(p); }
    else { e = avanzar(p, e, elegir); if (e.tokens.includes('t3')) corregida = true; }
    dibujo.marcar(e);
    pie.textContent = ['Una solicitud que se aprueba.', 'Falta documentación: vuelve al solicitante.', 'No cumple los requisitos: se rechaza.'][vuelta % 3];
  };
  dibujo.marcar(e);
  tic();
  if (!quieto) reloj = setInterval(tic, 1100);
  const raiz = h('section', { class: 'portada', 'aria-labelledby': 'portada-titulo' },
    h('div', { class: 'portada__texto' },
      h('h1', { class: 'portada__titulo', id: 'portada-titulo' }, 'Sistemas y Procesos de Negocio'),
      h('p', { class: 'portada__bajada' }, 'De la teoría de sistemas a los procesos en BPMN: la organización, sus estructuras, los organigramas según IRAM y los sistemas de información. Teoría de la cátedra, laboratorios para tocar cada concepto, juegos y el final resuelto.'),
      h('div', { class: 'portada__acciones' },
        enlaceBoton(`#/modulo/${(MODULOS.find((m) => !s.leidos[m.id]) || MODULOS[0]).id}`, s.leidos.m01 ? 'Seguir donde dejé' : 'Empezar por el principio', 'primario'),
        enlaceBoton('#/laboratorio/simulador-bpmn', 'Correr un proceso', 'secundario', 'lab'))),
    h('figure', { class: 'portada__escena' },
      h('div', { class: 'lienzo-bpmn portada__lienzo', tabindex: '0', role: 'group', 'aria-label': 'Proceso de afectación del espacio aéreo. Deslizá para ver todo.' }, dibujo),
      h('p', { class: 'portada__fuente' }, 'Final del 21/03/2025: afectación del espacio aéreo (EANA). ', pie)));
  raiz.destruir = () => clearInterval(reloj);
  return raiz;
}

export function vistaInicio(raiz, _params, { almacen }) {
  document.title = 'Modelando Ando · Sistemas y Procesos de Negocio';
  const s = almacen.leer();
  const hero = portada(s);
  raiz.append(hero, unidades(s), examenes(), agradecimiento(), otrasGuias());
  return () => hero.destruir();
}

// Las cinco unidades como carriles de un mismo pool: la materia entera es un proceso.
function unidades(s) {
  return h('div', { class: 'carriles', role: 'list' },
    UNIDADES.map((u) => h('section', { class: 'carril', role: 'listitem', dataset: { unidad: u.n }, 'aria-labelledby': `unidad-${u.n}` },
      h('header', { class: 'carril__cabecera' },
        h('p', { class: 'carril__n' }, u.titulo),
        h('h2', { class: 'carril__titulo', id: `unidad-${u.n}` }, u.tema),
        h('p', { class: 'carril__descripcion' }, u.descripcion),
        h('div', { class: 'carril__acciones' }, enlaceBoton(`#/simulacro/${u.n}`, 'Simulacro de preguntas', 'secundario'))),
      h('div', { class: 'carril__ruta' }, modulosDe(u.n).map((m) => filaModulo(m, { leido: s.leidos[m.id] }))))));
}

function examenes() {
  const n = EXAMENES.reduce((a, e) => a + e.items.length, 0);
  return h('section', { class: 'bloque inicio__examenes' },
    h('h2', { class: 'bloque__titulo' }, 'El final y los TP, resueltos'),
    h('p', { class: 'bloque__bajada' }, `El final del 21/03/2025 y los dos trabajos prácticos de 2024: ${n} ejercicios con la resolución completa y un laboratorio para practicar cada uno.`),
    h('div', { class: 'carril__acciones' }, enlaceBoton('#/examenes', 'Ver los resueltos', 'secundario', 'examen')));
}

const agradecimiento = () =>
  h('section', { class: 'gracias', 'aria-labelledby': 'gracias' },
    h('h2', { class: 'gracias__titulo', id: 'gracias' }, 'Gracias'),
    h('p', { class: 'gracias__texto' },
      'A ', h('strong', {}, 'Valentin Villa'), ', por juntar y compartir todo el material de esta guía: los cuadernillos de la cátedra, las presentaciones, los trabajos prácticos y el final. Sin ese trabajo no habría teoría, ni ejercicios resueltos, ni laboratorios.'),
    h('p', { class: 'gracias__texto' },
      'A la cátedra de Sistemas y Procesos de Negocio de la UTN-FRT, autora de los cuadernillos y los casos de los que salen los ejemplos.'));

const otrasGuias = () =>
  h('section', { class: 'otras-guias', 'aria-labelledby': 'otras-guias' },
    h('h2', { class: 'bloque__titulo', id: 'otras-guias' }, 'También probá'),
    OTRAS_GUIAS.map(({ anio, guias }) => [
      h('h3', { class: 'otras-guias__anio' }, anio),
      h('ul', { class: 'otras-guias__lista' }, guias.map(([nombre, materia, slug]) =>
        h('li', { class: 'otras-guias__item' },
          h('a', { class: 'otras-guias__sitio', href: `https://franco704.github.io/${slug}/`, target: '_blank', rel: 'noopener' },
            h('strong', {}, nombre), h('span', {}, materia)),
          h('a', { class: 'otras-guias__repo', href: `https://github.com/Franco704/${slug}`, target: '_blank', rel: 'noopener', 'aria-label': `Repositorio de ${nombre}` }, 'repositorio')))),
    ]));
