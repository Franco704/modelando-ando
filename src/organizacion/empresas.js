// Empresas de los ejemplos del material, listas para el laboratorio de organigramas.
const u = (nombre, nivel, hijos = [], gente = 0, tipo = 'linea') => ({ nombre, nivel, hijos, gente, tipo });
const asesor = (nombre) => ({ nombre, nivel: null, tipo: 'asesor', hijos: [] });

// Unidad 3, "Rosa S.A.": comercializa resmas A4 y cartulinas en San Miguel de Tucumán y el Gran San Miguel.
// Dotación del gerente general según el enunciado: 133.
export const ROSA = {
  nombre: 'Rosa S.A.',
  fuente: 'Cuadernillo de la Unidad 3 (gráficos 28 y 33)',
  estructura: 'Lineal con asesores',
  colegiados: ['Directorio'],
  raiz: u('Gerencia General', 1, [
    u('Gerencia de Comercialización', 2, [
      asesor('Asesor en estudio de mercado'),
      u('Departamento de Publicidad', 3, [
        u('División Publicidad en medios masivos', 4, [], 4),
        u('División Promoción en la vía pública', 4, [], 11),
      ]),
      u('Departamento de Ventas', 3, [
        u('División Zona San Miguel de Tucumán', 4, [
          u('Sección Clientes mayoristas (SMT)', 5, [], 10),
          u('Sección Clientes minoristas (SMT)', 5, [], 15),
        ]),
        u('División Zona Gran San Miguel de Tucumán', 4, [
          u('Sección Clientes mayoristas (GSMT)', 5, [], 15),
          u('Sección Clientes minoristas (GSMT)', 5, [], 20),
        ]),
      ]),
    ]),
    u('Gerencia de Producción', 2, [
      u('Departamento Resmas de papel A4', 3, [], 18),
      u('Departamento Cartulinas', 3, [], 8),
      u('Sección Almacenamiento de materias primas', 5, [], 6),
    ]),
    u('Gerencia de Recursos Humanos', 2, [
      u('Departamento Administración de personal', 3, [
        u('División Liquidación de sueldos', 4, [], 4),
        u('División Selección y toma de personal', 4, [], 3),
      ]),
    ]),
  ]),
  // Recuadros punteados con letra, desde el 2.º nivel
  departamentalizaciones: [
    ['A', 'Por funciones básicas', ['Gerencia de Comercialización', 'Gerencia de Producción', 'Gerencia de Recursos Humanos'], 'Las tres gerencias agrupan las grandes funciones de la empresa: vender, producir y administrar al personal.'],
    ['B', 'Por funciones derivadas', ['Departamento de Publicidad', 'Departamento de Ventas'], 'Comercialización se abre en dos subfunciones de su área: publicitar y vender.'],
    ['C', 'Por productos', ['Departamento Resmas de papel A4', 'Departamento Cartulinas'], 'Producción se divide según el bien que se fabrica.'],
    ['D', 'Por canales de acción', ['División Publicidad en medios masivos', 'División Promoción en la vía pública'], 'Publicidad se divide según el medio por el que llega al público.'],
    ['E', 'Por territorio', ['División Zona San Miguel de Tucumán', 'División Zona Gran San Miguel de Tucumán'], 'Ventas se divide según la zona geográfica que atiende.'],
    ['F', 'Por clientes', ['Sección Clientes mayoristas (SMT)', 'Sección Clientes minoristas (SMT)'], 'Cada zona atiende por separado a mayoristas y minoristas.'],
    ['G', 'Por clientes', ['Sección Clientes mayoristas (GSMT)', 'Sección Clientes minoristas (GSMT)'], 'Igual que en la otra zona.'],
    ['H', 'Por funciones derivadas', ['División Liquidación de sueldos', 'División Selección y toma de personal'], 'Administración de personal se abre en sus subfunciones.'],
  ],
};

// Organigrama de una empresa industrial dibujado a mano en una carpeta de práctica (con códigos de 4 dígitos).
export const INDUSTRIAL = {
  nombre: 'Empresa industrial (práctica)',
  fuente: 'Foto de una carpeta de práctica',
  estructura: 'Lineal con asesores',
  colegiados: [],
  raiz: u('Gerencia General', 1, [
    asesor('Asesor técnico'),
    u('Gerencia de Administración', 2, [
      u('Departamento Administración de personal', 3, [
        u('División Selección y toma de personal', 4, [], 3),
      ]),
    ]),
    u('Gerencia de Comercialización', 2, [
      u('Departamento Administración de ventas', 3, []),
      u('División Dimensionamiento del mercado', 4, [], 1),
      u('División Promoción de ventas', 4, [], 6),
      u('División Distribución física', 4, [], 5),
    ]),
    u('Gerencia de Producción', 2, [
      u('Departamento Ingeniería de fábrica', 3, [
        u('División Fabricación y montaje', 4, [], 2),
        u('División Tratamiento de desechos', 4, [], 4),
        u('División Mantenimiento fabril', 4, [], 4),
      ]),
    ]),
    u('Gerencia de Investigación y Desarrollo', 2, [
      u('Departamento Desarrollo de productos', 3, []),
    ]),
    u('División Confección de estadísticas', 4, [], 15),
  ]),
  departamentalizaciones: [
    ['A', 'Por funciones básicas', ['Gerencia de Administración', 'Gerencia de Comercialización', 'Gerencia de Producción', 'Gerencia de Investigación y Desarrollo'], 'Las gerencias de área agrupan las funciones básicas de una empresa industrial.'],
    ['B', 'Por proceso de fabricación', ['División Fabricación y montaje', 'División Tratamiento de desechos', 'División Mantenimiento fabril'], 'Ingeniería de fábrica se divide según las etapas e instalaciones de la planta.'],
  ],
};

export const EMPRESAS = { rosa: ROSA, industrial: INDUSTRIAL };
