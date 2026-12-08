// Organigramas según el material de la cátedra (Unidad 3) y la norma IRAM 34.504. Sin DOM.
// Una unidad = { nombre, nivel (1 = gerencia general … 5 = secciones), tipo: 'linea' | 'asesor' | 'comite',
//               gente?: personas a su cargo que no son jefaturas, hijos?: [unidad] }
// Una empresa = { nombre, niveles: [nombre de cada nivel], colegiados?: [nombre], raiz: unidad, departamentalizaciones?: [...] }

export const NIVELES = ['Gerencia general', 'Gerencias de áreas', 'Departamentos', 'Divisiones', 'Secciones'];
const esStaff = (u) => u.tipo === 'asesor' || u.tipo === 'comite';
export const lineas = (u) => (u.hijos || []).filter((h) => !esStaff(h));

// Código de n dígitos (n = niveles de línea). La posición del dígito es el nivel jerárquico de la unidad:
// se copia el código del superior y se pone, en la posición de su nivel, el orden entre sus hermanos de ese nivel.
// Los asesores llevan el código del superior con /A y los comités con /C. Los cuerpos colegiados, 2.000, 3.000…
export function codificar(empresa) {
  const n = empresa.niveles?.length || NIVELES.length;
  const codigos = new Map();
  const recorrer = (u, digitos) => {
    codigos.set(u, formato(digitos));
    const porNivel = {};
    for (const h of u.hijos || []) {
      if (esStaff(h)) { codigos.set(h, `${formato(digitos)}/${h.tipo === 'asesor' ? 'A' : 'C'}`); continue; }
      if (!(h.nivel > u.nivel && h.nivel <= n)) throw new Error(`${h.nombre}: el nivel ${h.nivel} no puede depender de ${u.nombre} (nivel ${u.nivel})`);
      porNivel[h.nivel] = (porNivel[h.nivel] || 0) + 1;
      if (porNivel[h.nivel] > 9) throw new Error(`${u.nombre}: más de 9 unidades en un mismo nivel`);
      const d = [...digitos];
      d[h.nivel - 1] = porNivel[h.nivel];
      recorrer(h, d);
    }
  };
  recorrer(empresa.raiz, [1, ...Array(n - 1).fill(0)]);
  (empresa.colegiados || []).forEach((c, i) => codigos.set(c, formato([i + 2, ...Array(n - 1).fill(0)])));
  return codigos;
}

// 1,1,2,1,0 -> "11.210" (separador de miles, como en los ejemplos de la cátedra)
export const formato = (digitos) => {
  const s = digitos.join('');
  return s.length > 3 ? `${s.slice(0, s.length - 3)}.${s.slice(-3)}` : s;
};

// Dotación: subordinados de una unidad = su propia gente + por cada jefatura de línea que depende de ella,
// la dotación de esa jefatura más uno (la jefatura misma). En los ejemplos resueltos del material
// (Rosa S.A., 133 personas) el asesor no se suma.
export function dotacion(u) {
  return (u.gente || 0) + lineas(u).reduce((s, h) => s + dotacion(h) + 1, 0);
}

export function todas(u, lista = []) {
  lista.push(u);
  (u.hijos || []).forEach((h) => todas(h, lista));
  return lista;
}

// Descripción literal: un artículo por la máxima autoridad y uno por cada unidad que depende de ella y tiene
// subunidades; dentro de cada artículo, apartados numerados para las subunidades con dependientes.
export function descripcionLiteral(empresa) {
  const cod = codificar(empresa);
  const nombre = (u) => `${u.nombre} (${cod.get(u)})`;
  const deps = (u) => {
    const lin = lineas(u).map((h, i) => `${i + 1}) ${nombre(h)}`);
    const st = (u.hijos || []).filter(esStaff).map((h) => `el ${h.nombre} (${cod.get(h)})`);
    return [...lin, ...st].join(', ');
  };
  const articulos = [];
  const raiz = empresa.raiz;
  articulos.push({ texto: `${nombre(raiz)}, dependen de ella: ${deps(raiz)}.`, apartados: [] });
  for (const h of lineas(raiz).filter((x) => (x.hijos || []).length)) {
    const apartados = [];
    const bajar = (u, prof) => lineas(u).forEach((x, i) => {
      if (!(x.hijos || []).length) return;
      apartados.push({ prof, texto: `${i + 1}) ${nombre(x)}, dependen: ${deps(x)}.` });
      bajar(x, prof + 1);
    });
    bajar(h, 0);
    articulos.push({ texto: `${nombre(h)}, dependen de ella: ${deps(h)}.`, apartados });
  }
  return articulos.map((a, i) => ({ ...a, numero: i + 1 }));
}

// Ubicación para dibujar: cada hoja ocupa una columna; un jefe se centra sobre sus dependientes de línea.
// Los asesores ocupan una columna propia junto al jefe y quedan medio nivel más abajo.
export function ubicar(empresa) {
  const pos = new Map();
  let col = 0;
  const poner = (u) => {
    const hijos = u.hijos || [];
    if (!hijos.length) { pos.set(u, { x: col++, y: u.nivel - 1 }); return; }
    const xs = [];
    for (const h of hijos) {
      if (esStaff(h)) { pos.set(h, { x: col++, y: u.nivel - 0.5, staff: true }); continue; }
      poner(h);
      xs.push(pos.get(h).x);
    }
    pos.set(u, { x: xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : col++, y: u.nivel - 1 });
  };
  poner(empresa.raiz);
  return { pos, columnas: col };
}
