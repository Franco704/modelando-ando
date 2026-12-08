import { planificar, fechas } from '../planificacion/gantt.js';
import { TP2_GANTT } from '../planificacion/proyectos.js';

const r = String.raw;
const fecha = (d) => d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: '2-digit' });

export default {
  resumen: r`El proyecto del **TP 2**: lanzamiento de un producto desde el viernes 24/05/2024, de lunes a viernes. Cambiá la duración de cualquier tarea y mirá cómo se mueven las fechas, las holguras y el **camino crítico** (en color).`,
  observa: [r`Alargar una tarea con holgura no atrasa el proyecto hasta que se come toda la holgura.`, r`Si T3 pasa de 70 a 72 días, el camino crítico cambia: ahora manda la rama del prototipo.`],
  ancho: true,
  montar(m) {
    const { h } = m;
    const tareas = TP2_GANTT.tareas.map((t) => ({ ...t }));
    const inicio = new Date(...TP2_GANTT.inicio);
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'gantt');
    svg.setAttribute('role', 'img');
    const tabla = h('tbody');
    const pintar = () => {
      const g = planificar(tareas);
      const DIA = 4, IZQ = 230, FILA = 34, alto = 40 + g.tareas.length * FILA;
      const ancho = IZQ + g.duracion * DIA + 20;
      svg.setAttribute('viewBox', `0 0 ${ancho} ${alto}`);
      svg.setAttribute('width', ancho);
      svg.setAttribute('aria-label', `Gantt: ${g.duracion} días hábiles; camino crítico ${g.critico.join(', ')}`);
      let s = '';
      for (let d = 0; d <= g.duracion; d += 20) s += `<line x1="${IZQ + d * DIA}" x2="${IZQ + d * DIA}" y1="24" y2="${alto}" class="gantt__guia"/><text x="${IZQ + d * DIA}" y="16" text-anchor="middle" class="gantt__eje">${d}</text>`;
      g.tareas.forEach((t, i) => {
        const y = 32 + i * FILA;
        s += `<text x="8" y="${y + 17}" class="gantt__nombre">${t.id} ${t.nombre.length > 26 ? t.nombre.slice(0, 25) + '…' : t.nombre}</text>`;
        s += `<rect x="${IZQ + t.inicio * DIA}" y="${y + 4}" width="${t.dur * DIA}" height="20" rx="3" class="gantt__barra${t.critica ? ' gantt__barra--critica' : ''}"/>`;
        if (t.holgura) s += `<rect x="${IZQ + t.fin * DIA}" y="${y + 11}" width="${t.holgura * DIA}" height="6" class="gantt__holgura"/>`;
        for (const p of t.prev) {
          const a = g.tareas.find((x) => x.id === p), ya = 32 + g.tareas.indexOf(a) * FILA;
          s += `<path d="M${IZQ + a.fin * DIA} ${ya + 14}H${IZQ + t.inicio * DIA - 4}V${y + 4}" class="gantt__dep"/>`;
        }
      });
      svg.innerHTML = s;
      tabla.replaceChildren(...g.tareas.map((t) => {
        const f = fechas(t, inicio);
        return h('tr', { class: t.critica && 'es-critica' }, h('th', { scope: 'row' }, t.id), h('td', {}, t.dur), h('td', {}, t.prev.join(', ') || '—'), h('td', {}, fecha(f.inicio)), h('td', {}, fecha(f.fin)), h('td', {}, t.holgura));
      }));
      const fin = fechas(g.tareas.reduce((a, b) => (b.fin > a.fin ? b : a)), inicio).fin;
      m.leer(m.dato('Duración', `${g.duracion} días hábiles`), m.dato('Termina', fecha(fin)), m.dato('Camino crítico', g.critico.join(' → ')));
    };
    m.vista.append(h('div', { class: 'lienzo-ancho', tabindex: '0', role: 'group', 'aria-label': 'Diagrama de Gantt. Deslizá para ver todo.' }, svg),
      h('div', { class: 'tabla-desplazable' }, h('table', { class: 'tabla-datos' },
        h('thead', {}, h('tr', {}, ['Tarea', 'Días', 'Pred.', 'Inicio', 'Fin', 'Holgura'].map((x) => h('th', { scope: 'col' }, x)))), tabla)));
    m.panel.append(h('div', { class: 'duraciones' }, tareas.map((t) => {
      const inp = h('input', { type: 'number', min: 1, max: 200, value: t.dur, class: 'campo__entrada campo__entrada--corta', 'aria-label': `Duración de ${t.id} ${t.nombre}` });
      inp.addEventListener('input', () => { const v = Math.round(+inp.value); if (v >= 1 && v <= 200) { t.dur = v; pintar(); } });
      return h('label', { class: 'duraciones__fila', title: t.nombre }, h('span', {}, `${t.id} ${t.nombre}`), inp);
    })), m.boton('Volver a los datos del TP', () => { tareas.forEach((t, i) => { t.dur = TP2_GANTT.tareas[i].dur; }); m.panel.querySelectorAll('input[type=number]').forEach((x, i) => { x.value = tareas[i].dur; }); pintar(); }));
    pintar();
  },
};
