const r = String.raw;

const FUERZAS = [['competidores', 'Competidores tradicionales'], ['nuevos', 'Nuevos participantes'], ['sustitutos', 'Sustitutos'], ['clientes', 'Poder de los clientes'], ['proveedores', 'Poder de los proveedores']];
const EMPRESAS = {
  super: { nombre: 'Fresco Market', ej: { competidores: 'Cadenas grandes y autoservicios del barrio', nuevos: 'Un súper de cercanía que abre a dos cuadras', sustitutos: 'Compras online y apps de delivery', clientes: 'Cambian de súper sin costo', proveedores: 'Las grandes marcas imponen precios' }, sug: { competidores: 3, nuevos: 2, sustitutos: 2, clientes: 3, proveedores: 3 } },
  juguetes: { nombre: 'Juguetes del Norte', ej: { competidores: 'Otras jugueterías y cadenas', nuevos: 'Tiendas online de importados', sustitutos: 'Videojuegos y pantallas', clientes: 'Padres que comparan precios', proveedores: 'Licencias de personajes populares' }, sug: { competidores: 2, nuevos: 2, sustitutos: 3, clientes: 2, proveedores: 2 } },
  software: { nombre: 'SoftwareTech S.A.', ej: { competidores: 'Otras software factories del NOA', nuevos: 'Freelancers y empresas remotas de todo el país', sustitutos: 'Sistemas enlatados y en la nube', clientes: 'Empresas que pueden cambiar de proveedor', proveedores: 'Programadores escasos y bien pagos' }, sug: { competidores: 2, nuevos: 3, sustitutos: 3, clientes: 2, proveedores: 3 } },
};
const NIVELES = ['', 'Baja', 'Media', 'Alta'];
const ESTRATEGIA = [
  [(t) => t.clientes >= 3 && t.sustitutos >= 2, 'Intimidad con el cliente: un programa de fidelización (CRM) sube el costo de cambiarse.'],
  [(t) => t.competidores >= 3, 'Liderazgo en costos o diferenciación: competir solo por precio con muchos rivales es peligroso.'],
  [(t) => t.proveedores >= 3, 'Intimidad con los proveedores (SCM) o buscar proveedores alternativos.'],
  [() => true, 'Enfoque en un nicho: atenderlo mejor que nadie.'],
];

export default {
  resumen: r`Elegí una empresa y calificá cada fuerza de Porter de baja a alta. Las flechas se engrosan con la presión y abajo aparece una estrategia genérica para responder.`,
  observa: [r`Cuanto más fuertes las cinco fuerzas, menos atractivo el sector y más importa la estrategia.`, r`Los sistemas de información son una herramienta para cada estrategia: costos (reposición continua), clientes (CRM), proveedores (SCM).`],
  montar(m) {
    const { h } = m;
    let actual = 'super', t = { ...EMPRESAS.super.sug };
    const diagrama = h('div', { class: 'fuerzas' });
    const controles = h('div');
    const pintar = () => {
      const e = EMPRESAS[actual];
      diagrama.replaceChildren(h('div', { class: 'fuerzas__centro' }, e.nombre),
        ...FUERZAS.map(([k, n]) => h('div', { class: `fuerzas__f fuerzas__f--${k}`, style: `--p:${t[k]}` }, h('strong', {}, n), h('span', {}, e.ej[k]), h('em', {}, NIVELES[t[k]]))));
      const total = Object.values(t).reduce((a, b) => a + b, 0);
      m.leer(m.dato('Presión total', `${total} de 15`), m.dato('Sector', total >= 12 ? 'poco atractivo' : total >= 9 ? 'intermedio' : 'atractivo'), h('p', {}, h('strong', {}, 'Estrategia sugerida: '), ESTRATEGIA.find(([c]) => c(t))[1]));
    };
    const armar = () => controles.replaceChildren(...FUERZAS.map(([k, n]) =>
      m.deslizador({ etiqueta: n, min: 1, max: 3, paso: 1, valor: t[k], formato: (v) => NIVELES[v], alCambiar: (v) => { t[k] = v; pintar(); } })));
    m.vista.append(diagrama);
    m.panel.append(m.selector({ etiqueta: 'Empresa', opciones: Object.entries(EMPRESAS).map(([k, e]) => [k, e.nombre]), valor: actual, alCambiar: (v) => { actual = v; t = { ...EMPRESAS[v].sug }; armar(); pintar(); } }), controles);
    armar();
    pintar();
  },
};
