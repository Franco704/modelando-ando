import { EMPRESAS } from '../organizacion/empresas.js';
import { codificar, dotacion, todas, descripcionLiteral } from '../organizacion/organigrama.js';
import { dibujarOrganigrama } from '../graficos/organigrama.js';

const r = String.raw;

export default {
  resumen: r`El organigrama de **Rosa S.A.**, el ejemplo resuelto de la cátedra, con entegramas según IRAM 34.504: nombre arriba, **código** abajo a la izquierda y **dotación** abajo a la derecha. Cambiá la gente de cada sección y mirá cómo se recalculan las dotaciones y la descripción literal.`,
  observa: [r`La dotación de un jefe suma la de cada jefatura que depende de él **más uno** (la jefatura misma). El asesor no se cuenta.`, r`El código copia el del jefe y cambia solo el dígito de su propio nivel: la sección de Almacenamiento cuelga de una gerencia y es ~12.001~.`],
  ancho: true,
  montar(m) {
    const { h } = m;
    const empresa = structuredClone(EMPRESAS.rosa);
    const ver = { codigos: true, dotaciones: true, deptos: false };
    const marco = h('div', { class: 'lienzo-ancho', tabindex: '0', role: 'group', 'aria-label': 'Organigrama de Rosa S.A. Deslizá para ver todo.' });
    const literal = h('div', { class: 'literal' });
    const pintar = () => {
      marco.replaceChildren(dibujarOrganigrama(empresa, ver));
      literal.replaceChildren(h('h4', { class: 'subtitulo' }, 'Descripción literal'), ...descripcionLiteral(empresa).map((a) =>
        h('div', { class: 'literal__articulo' }, h('p', {}, h('strong', {}, `Artículo ${a.numero}°: `), a.texto),
          a.apartados.map((x) => h('p', { class: 'literal__apartado', style: `--prof:${x.prof}` }, x.texto)))));
      m.leer(m.dato('Dotación de la Gerencia General', dotacion(empresa.raiz)), m.dato('Unidades codificadas', codificar(empresa).size));
    };
    const hojas = todas(empresa.raiz).filter((u) => u.tipo === 'linea' && u.gente);
    m.vista.append(marco, literal);
    m.panel.append(
      h('fieldset', { class: 'selector' }, h('legend', { class: 'selector__etiqueta' }, 'Mostrar'),
        ...[['codigos', 'Códigos'], ['dotaciones', 'Dotación'], ['deptos', 'Departamentalizaciones']].map(([k, t]) => {
          const c = h('input', { type: 'checkbox', checked: ver[k] });
          c.addEventListener('change', () => { ver[k] = c.checked; pintar(); });
          return h('label', { class: 'casilla' }, c, h('span', {}, t));
        })),
      h('details', { class: 'gente' }, h('summary', {}, 'Personas en cada unidad'),
        ...hojas.map((u) => {
          const inp = h('input', { type: 'number', min: 0, max: 99, value: u.gente, class: 'campo__entrada campo__entrada--corta', 'aria-label': `Personas en ${u.nombre}` });
          inp.addEventListener('input', () => { const v = Math.round(+inp.value); if (v >= 0 && v <= 99) { u.gente = v; pintar(); } });
          return h('label', { class: 'duraciones__fila' }, h('span', {}, u.nombre.replace(/^(Sección|División|Departamento) /, '')), inp);
        })));
    pintar();
    // En el celular el organigrama no entra: arranca centrado en la gerencia general, no en el margen vacío
    requestAnimationFrame(() => {
      const cajas = [...marco.querySelectorAll('.orga-caja:not(.orga-caja--colegiado):not(.orga-caja--staff)')];
      const gg = cajas.reduce((a, c) => (c.getBoundingClientRect().top < a.getBoundingClientRect().top ? c : a), cajas[0]);
      if (gg) marco.scrollLeft += gg.getBoundingClientRect().left + gg.getBoundingClientRect().width / 2 - marco.getBoundingClientRect().left - marco.clientWidth / 2;
    });
  },
};
