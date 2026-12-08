// Mapa de la materia. Los metadatos viven acá (livianos) y el contenido de cada módulo se carga al entrar.
// Las unidades siguen los cuadernillos de la cátedra (UTN-FRT): TGS, organizaciones, estructura organizativa,
// sistemas de información (Laudon) y modelado de procesos con BPMN.

export const UNIDADES = [
  {
    n: 1, titulo: 'Unidad 1', tema: 'Teoría General de los Sistemas',
    descripcion: 'Qué es un sistema, sus parámetros y su frontera, la metodología sistémica de cinco pasos, el diagrama de bloques, la clasificación de sistemas y los conceptos derivados: sinergia, entropía, homeostasis…',
  },
  {
    n: 2, titulo: 'Unidad 2', tema: 'Las organizaciones',
    descripcion: 'La organización como sistema social abierto: su contexto, su clasificación, la administración, la productividad, los costos, el punto de equilibrio y la planificación con el diagrama de Gantt.',
  },
  {
    n: 3, titulo: 'Unidad 3', tema: 'Diseño de la estructura organizativa',
    descripcion: 'Áreas y funciones operativas, estructuras jerárquicas, departamentalización y organigramas según la norma IRAM: codificación, dotación de personal y descripción literal.',
  },
  {
    n: 4, titulo: 'Unidad 4', tema: 'Sistemas de información',
    descripcion: 'Qué es un sistema de información y sus dimensiones, los procesos de negocio, los TPS, MIS, DSS y ESS, las aplicaciones empresariales, la estrategia competitiva y los aspectos éticos.',
  },
  {
    n: 5, titulo: 'Unidad 5', tema: 'Procesos de negocio y BPMN',
    descripcion: 'Qué es un proceso de negocio, la reingeniería de Hammer y Champy, la notación BPMN (eventos, actividades, compuertas, carriles y artefactos) y cómo pasar de un enunciado al diagrama.',
  },
];

// id = mNN: es la ruta (#/modulo/m07) y la clave del progreso guardado, así que no cambia; archivo = el tema.
// fuente = de qué material sale.
const ARCHIVOS = {
  m01: 'concepto-de-sistema', m02: 'parametros-y-frontera', m03: 'metodologia-sistemica', m04: 'clasificacion-de-sistemas',
  m05: 'conceptos-derivados', m06: 'sistemas-sociales', m07: 'la-organizacion', m08: 'clasificacion-de-organizaciones',
  m09: 'administracion-y-productividad', m10: 'costos-y-punto-de-equilibrio', m11: 'planificacion-y-gantt',
  m12: 'areas-funcionales', m13: 'estructuras-y-departamentalizacion', m14: 'organigramas',
  m15: 'sistemas-de-informacion', m16: 'tipos-de-sistemas', m17: 'estrategia-y-etica',
  m18: 'procesos-y-reingenieria', m19: 'bpmn-elementos', m20: 'modelar-un-proceso',
};
const m = (n, unidad, fuente, titulo, resumen, labs = [], claves = '') => {
  const id = `m${String(n).padStart(2, '0')}`;
  return { id, n, archivo: ARCHIVOS[id], unidad, fuente, titulo, resumen, labs, claves };
};

export const MODULOS = [
  m(1, 1, 'Cuadernillo U1, 1.1 a 1.3', 'Qué es un sistema', 'Bertalanffy, la definición de sistema, el aporte de Miller y los enfoques', [], 'tgs bertalanffy miller enfoque analitico sistemico interdisciplinario premisas'),
  m(2, 1, 'Cuadernillo U1, 1.3.4 a 1.7', 'Parámetros, frontera y diagrama de bloques', 'Entradas, salidas, función proceso, retroalimentación, entorno y límite', ['diagrama-de-bloques', 'retroalimentacion'], 'entrada salida proceso feedback contexto limite frontera bloques'),
  m(3, 1, 'Levaggi y TP 1', 'La metodología sistémica', 'Los cinco pasos: objetivo de análisis, frontera, parámetros, representación y función criterio', ['metodologia-sistemica'], 'levaggi cinco pasos objetivo funcion criterio frontera'),
  m(4, 1, 'Cuadernillo U1, 1.9', 'Clasificación de los sistemas', 'Según sus elementos, el contexto, el comportamiento, el control y el origen', ['clasificador-de-sistemas'], 'concreto abstracto abierto cerrado deterministico probabilistico beer natural artificial'),
  m(5, 1, 'Cuadernillo U1, 1.4 a 1.6', 'Conceptos derivados y comportamiento', 'Totalidad, homeostasis, entropía, sinergia, recursividad, equifinalidad y más', [], 'sinergia entropia homeostasis recursividad teleologia equifinalidad isomorfismo morfogenesis'),
  m(6, 2, 'Cuadernillo U2, cap. 3 y 4', 'El hombre y los sistemas sociales', 'Relaciones persona-persona y persona-grupo, satisfacción y frustración', [], 'social conducta frustracion satisfaccion psicologia sociologia'),
  m(7, 2, 'Cuadernillo U2, cap. 5, 6, 8 y 9', 'La organización como sistema abierto', 'Definiciones, componentes, misión y visión, macroambiente, entorno y globalización', ['entorno-de-la-organizacion'], 'organizacion laudon mision vision macroambiente entorno globalizacion etnocentrico'),
  m(8, 2, 'Cuadernillo U2, cap. 7', 'Clasificación de las organizaciones', 'Por capital, lucro, mercado, tamaño, actividad, forma jurídica y tipo de Laudon', ['clasificador-de-organizaciones'], 'publica privada mixta lucro pyme sa srl burocracia adhocracia'),
  m(9, 2, 'Cuadernillo U2, cap. 12 y funciones', 'Administración y productividad', 'Eficacia, eficiencia, el proceso administrativo y la productividad parcial y total', ['productividad'], 'productividad eficiencia eficacia planeacion organizacion direccion control fayol koontz'),
  m(10, 2, 'Cuadernillo U2, cap. 10 y 11', 'Costos y punto de equilibrio', 'Costos fijos y variables, margen de contribución y el punto muerto', ['punto-de-equilibrio'], 'costo fijo variable margen contribucion equilibrio break even'),
  m(11, 2, 'TP 2 de 2024', 'Planificación y diagrama de Gantt', 'Tareas, duraciones, precedencias y camino crítico', ['gantt'], 'gantt ganttproject tarea predecesora camino critico holgura'),
  m(12, 3, 'Cuadernillo U3', 'Áreas y funciones operativas', 'Fayol y las siete áreas: funciones básicas y derivadas', [], 'fayol produccion comercializacion finanzas administracion personal investigacion'),
  m(13, 3, 'Cuadernillo U3', 'Estructuras y departamentalización', 'Lineal, funcional, con asesores, comités y los criterios para agrupar', ['departamentalizacion'], 'lineal funcional staff comite departamentalizacion matricial proyecto territorio'),
  m(14, 3, 'Cuadernillo U3 e IRAM 34.504', 'Organigramas', 'Entegramas, niveles, codificación, dotación y descripción literal', ['organigrama'], 'organigrama iram entegrama codigo dotacion descripcion literal'),
  m(15, 4, 'Laudon, cap. 1', 'Sistemas de información', 'Datos e información, entrada-proceso-salida, dimensiones y características', ['de-datos-a-informacion'], 'sistema de informacion dato informacion dimensiones tecnologia sociotecnico'),
  m(16, 4, 'Laudon, cap. 2', 'Procesos de negocio y tipos de sistemas', 'TPS, MIS, DSS, ESS y las aplicaciones empresariales ERP, SCM, CRM y KMS', ['piramide-de-sistemas'], 'tps mis dss ess erp scm crm kms gerencia operativa'),
  m(17, 4, 'Laudon, cap. 3 y 4', 'Estrategia y ética', 'Fuerzas de Porter, cadena de valor, dimensiones morales y principios éticos', ['cinco-fuerzas'], 'porter cadena de valor estrategia etica kant utilitarista privacidad'),
  m(18, 5, 'Hammer y Champy; Laudon, cap. 2', 'Procesos de negocio y reingeniería', 'Pensar en procesos, no en tareas: IBM Credit y Ford', ['reingenieria'], 'proceso reingenieria hammer champy ibm ford radical'),
  m(19, 5, 'Guía de Referencia y Modelado BPMN', 'Los elementos de BPMN', 'Eventos, actividades, compuertas, flujos, pools, carriles y artefactos', ['simulador-bpmn'], 'bpmn evento tarea gateway compuerta pool lane carril artefacto'),
  m(20, 5, 'Final del 21/03/2025', 'Del enunciado al diagrama', 'Cómo modelar un proceso paso a paso y los errores que más se corrigen', ['arma-el-proceso'], 'modelar bpmn ejercicio final eana'),
];

export const moduloPorId = (id) => MODULOS.find((x) => x.id === id);
export const modulosDe = (unidad) => MODULOS.filter((x) => x.unidad === unidad);
export const rotulo = (m) => m.fuente;

// Carga perezosa del contenido (Virtual Proxy): la Unidad 1 no descarga el texto de la 5.
export async function cargarModulo(id) {
  const meta = moduloPorId(id);
  if (!meta) return null;
  const contenido = (await import(`./modulos/${meta.archivo}.js`)).default;
  return { ...meta, ...contenido };
}
