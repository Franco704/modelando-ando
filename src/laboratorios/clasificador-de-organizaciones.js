const r = String.raw;

// Los cuatro casos del TP 2 de 2024 y EANA (final del 21/03/2025). Cada respuesta acepta una o varias opciones.
const CRITERIOS = [
  ['capital', 'Capital', [['privado', 'Privado'], ['publico', 'Público'], ['mixto', 'Mixto']]],
  ['fines', 'Fines', [['con', 'Con fines de lucro'], ['sin', 'Sin fines de lucro']]],
  ['ambito', 'Mercado que cubre', [['local', 'Local'], ['provincial', 'Provincial'], ['regional', 'Regional'], ['nacional', 'Nacional'], ['internacional', 'Internacional']]],
  ['tamano', 'Tamaño', [['micro', 'Micro (hasta 5)'], ['pequena', 'Pequeña (6 a 50)'], ['mediana', 'Mediana (51 a 200)'], ['grande', 'Grande (más de 200)']]],
  ['sector', 'Sector', [['primario', 'Primario'], ['secundario', 'Secundario'], ['terciario', 'Terciario']]],
];
const CASOS = {
  juguetes: { nombre: 'Juguetes del Norte', fuente: 'TP 2 de 2024, caso 1',
    relato: 'Produce y vende juguetes. Empezó como una tienda local y hoy opera en varias ciudades del país; atiende sobre todo el mercado local y regional. Unos 180 empleados.',
    r: { capital: 'privado', fines: 'con', ambito: ['regional', 'nacional'], tamano: 'mediana', sector: 'secundario' },
    por: { ambito: 'El caso dice "local y regional", pero opera en varias ciudades del país: justificá la que elijas.', tamano: '180 está entre 51 y 200.', sector: 'Fabrica juguetes (además los vende).' } },
  fgds: { nombre: 'Fundación Global de Desarrollo Sostenible', fuente: 'TP 2 de 2024, caso 2',
    relato: 'Organización sin fines de lucro fundada con aportes de varias personas; proyectos en múltiples países, como "Educación para Todos" en África, con unos mil colaboradores.',
    r: { capital: 'privado', fines: 'sin', ambito: 'internacional', tamano: 'grande', sector: 'terciario' },
    por: { capital: 'Lo aportaron personas, no el Estado.', ambito: 'Trabaja en múltiples países.', tamano: 'Unos mil colaboradores.' } },
  escuela: { nombre: 'Escuela Primaria N.° 109', fuente: 'TP 2 de 2024, caso 3',
    relato: 'Establecimiento de gestión pública en Cruz Alta, Tucumán, con unos 45 empleados. Educación inicial, primaria y secundaria.',
    r: { capital: 'publico', fines: 'sin', ambito: 'local', tamano: 'pequena', sector: 'terciario' },
    por: { ambito: 'Atiende a la comunidad local.', tamano: '45 empleados: de 6 a 50.', sector: 'La educación es un servicio.' } },
  software: { nombre: 'SoftwareTech S.A.', fuente: 'TP 2 de 2024, caso 4',
    relato: 'Empresa de software fundada en 2023 por 5 emprendedores, que son los encargados. Atiende empresas de Jujuy, Salta y La Rioja.',
    r: { capital: 'privado', fines: 'con', ambito: 'regional', tamano: 'micro', sector: 'terciario' },
    por: { ambito: 'Varias provincias del NOA: regional.', tamano: 'Son 5 personas: micro.', sector: 'Presta un servicio (desarrollo de software).' } },
  eana: { nombre: 'EANA', fuente: 'Final del 21/03/2025, ejercicio 3',
    relato: 'Empresa Argentina de Navegación Aérea: sociedad del Estado que presta los servicios de navegación aérea en todo el país.',
    r: { capital: 'publico', fines: ['con', 'sin'], ambito: 'nacional', tamano: 'grande', sector: 'terciario' },
    por: { fines: 'Es una S.A. que cobra tasas, pero su objetivo es el servicio público: lo que se evalúa es la justificación.' } },
};

export default {
  resumen: r`Los cuatro casos del **TP 2 de 2024** y EANA, del final. Leé el relato, clasificá con cada criterio y revisá: cada respuesta trae el dato del caso que la justifica.`,
  observa: [r`El tamaño se decide **solo por la cantidad de empleados**: micro hasta 5, pequeña de 6 a 50, mediana de 51 a 200, grande más de 200.`, r`"Sin fines de lucro" no quiere decir sin actividad económica.`],
  montar(m) {
    const { h } = m;
    let actual = 'juguetes';
    const armar = () => {
      const c = CASOS[actual];
      const filas = CRITERIOS.map(([k, etiqueta, ops]) => {
        const sel = h('select', { class: 'clasif__select', 'aria-label': etiqueta }, h('option', { value: '' }, 'Elegí…'), ops.map(([v, t]) => h('option', { value: v }, t)));
        const nota = h('div', { class: 'clasif__nota' });
        return { k, sel, nota, ops, fila: h('li', { class: 'clasif__fila' }, h('span', { class: 'clasif__texto' }, etiqueta), sel, nota) };
      });
      const total = h('p', { class: 'clasif__resultado', 'aria-live': 'polite' });
      const revisar = () => {
        let bien = 0;
        for (const f of filas) {
          const vale = [].concat(c.r[f.k]);
          const ok = vale.includes(f.sel.value);
          bien += ok;
          f.fila.classList.toggle('es-ok', ok); f.fila.classList.toggle('es-err', !ok);
          f.nota.textContent = `${ok ? '' : `Es: ${f.ops.filter(([v]) => vale.includes(v)).map(([, t]) => t).join(' o ')}. `}${c.por[f.k] || ''}`;
        }
        total.textContent = `${bien} de ${filas.length} bien.`;
      };
      m.vista.replaceChildren(h('blockquote', { class: 'relato' }, h('p', {}, c.relato), h('cite', {}, c.fuente)),
        h('div', { class: 'clasif' }, h('ul', { class: 'clasif__lista' }, filas.map((f) => f.fila)),
          h('div', { class: 'clasif__acciones' }, m.boton('Revisar', revisar, { variante: 'primario' })), total));
    };
    const sel = h('select', { class: 'campo__entrada', 'aria-label': 'Caso' }, Object.entries(CASOS).map(([k, c]) => h('option', { value: k }, c.nombre)));
    sel.addEventListener('change', () => { actual = sel.value; armar(); });
    m.panel.append(h('label', { class: 'campo' }, h('span', { class: 'campo__etiqueta' }, 'Caso'), sel));
    armar();
  },
};
