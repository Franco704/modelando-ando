import { EMPRESAS } from '../organizacion/empresas.js';
import { dibujarOrganigrama } from '../graficos/organigrama.js';

const r = String.raw;
const CRITERIOS = ['Por funciones básicas', 'Por funciones derivadas', 'Por productos', 'Por territorio', 'Por clientes', 'Por canales de acción', 'Por proceso de fabricación', 'Por turnos', 'Por grupo numérico', 'Por proyecto'];

export default {
  resumen: r`Cada recuadro punteado con una letra es una **departamentalización**. Tocá una letra, mirá qué unidades agrupa y elegí el criterio. Así se resuelve el punto d del ejercicio de organigramas del final.`,
  observa: [r`La pregunta clave: **¿según qué se dividió el jefe?** Según lo que se fabrica es por productos; según la zona, por territorio; según a quién se vende, por clientes.`, r`Una misma empresa combina varios criterios en distintos niveles.`],
  ancho: true,
  montar(m) {
    const { h } = m;
    let empresa = EMPRESAS.rosa, letra = 'A';
    const marco = h('div', { class: 'lienzo-ancho', tabindex: '0', role: 'group', 'aria-label': 'Organigrama. Deslizá para ver todo.' });
    const preguntas = h('div', { class: 'deptos' });
    const respuestas = {};
    const pintar = () => {
      marco.replaceChildren(dibujarOrganigrama(empresa, { marcar: letra, codigos: false, dotaciones: false }));
      marco.querySelectorAll('.orga-depto').forEach((rc) => rc.addEventListener('click', () => { letra = rc.dataset.letra; pintar(); }));
      preguntas.replaceChildren(...empresa.departamentalizaciones.map(([l, tipo, unidades, por]) => {
        const sel = h('select', { class: 'clasif__select', 'aria-label': `Criterio del recuadro ${l}` }, h('option', { value: '' }, 'Elegí…'), CRITERIOS.map((c) => h('option', { value: c, selected: respuestas[l] === c }, c)));
        const nota = h('div', { class: 'clasif__nota' });
        const fila = h('li', { class: ['clasif__fila', l === letra && 'es-actual'] },
          h('button', { type: 'button', class: 'deptos__letra', 'aria-pressed': String(l === letra), onclick: () => { letra = l; pintar(); } }, l),
          h('span', { class: 'clasif__texto' }, unidades.join(', ')), sel, nota);
        const ver = () => {
          if (!sel.value) return;
          const ok = sel.value === tipo;
          fila.classList.toggle('es-ok', ok); fila.classList.toggle('es-err', !ok);
          nota.textContent = ok ? `Se aplica departamentalización ${tipo.toLowerCase()} porque ${por.charAt(0).toLowerCase()}${por.slice(1)}` : `No. Pista: ${por}`;
        };
        sel.addEventListener('change', () => { respuestas[l] = sel.value; ver(); });
        ver();
        return fila;
      }));
    };
    m.vista.append(marco, h('ul', { class: 'clasif__lista' }, preguntas));
    m.panel.append(m.selector({ etiqueta: 'Empresa', opciones: Object.entries(EMPRESAS).map(([k, e]) => [k, e.nombre]), valor: 'rosa', alCambiar: (k) => { empresa = EMPRESAS[k]; letra = 'A'; for (const x in respuestas) delete respuestas[x]; pintar(); } }));
    m.leer(m.dato('Estructura', empresa.estructura));
    pintar();
    // En el celular el organigrama no entra: arranca centrado en la gerencia general, no en el margen vacío
    requestAnimationFrame(() => {
      const cajas = [...marco.querySelectorAll('.orga-caja:not(.orga-caja--colegiado):not(.orga-caja--staff)')];
      const gg = cajas.reduce((a, c) => (c.getBoundingClientRect().top < a.getBoundingClientRect().top ? c : a), cajas[0]);
      if (gg) marco.scrollLeft += gg.getBoundingClientRect().left + gg.getBoundingClientRect().width / 2 - marco.getBoundingClientRect().left - marco.clientWidth / 2;
    });
  },
};
