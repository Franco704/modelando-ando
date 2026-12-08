// Catálogo de juegos; el código de cada uno se descarga al abrirlo. Contrato: export default { montar(j) -> limpiar? },
// donde j trae { area, h, texto, boton, terminar(puntaje, texto) }.
export const JUEGOS = {
  'concepto-relampago': { titulo: '¿Qué concepto es?', resumen: 'Homeostasis, entropía, sinergia, equifinalidad… Un caso por vez y un minuto para reconocer el concepto de la TGS.', unidad: 1 },
  'que-sector-es': { titulo: '¿Primario, secundario o terciario?', resumen: 'Organizaciones de Tucumán y del país: decidí rápido a qué sector de la economía pertenecen.', unidad: 2 },
  'que-departamentalizacion': { titulo: '¿Qué departamentalización es?', resumen: 'Te describen cómo se divide un jefe: ¿por funciones, productos, territorio, clientes, canales, procesos o turnos?', unidad: 3 },
  'que-sistema-es': { titulo: 'TPS, MIS, DSS o ESS', resumen: 'Sistemas de información de empresas reales: ubicalos en la pirámide de Laudon antes de que se acabe el minuto.', unidad: 4 },
  'que-simbolo-bpmn': { titulo: '¿Qué símbolo BPMN es?', resumen: 'Eventos de borde fino, doble o grueso, gateways, flujos de mensaje: reconocé cada figura de la notación.', unidad: 5 },
  'ordena-el-proceso': { titulo: 'Ordená el proceso', resumen: 'Los pasos de un proceso o una metodología vienen mezclados: tocalos en el orden correcto.', unidad: 5 },
  'vf-relampago': { titulo: 'Verdadero o falso relámpago', resumen: 'Afirmaciones de toda la materia, un minuto, sin red.', unidad: 'final' },
};

export async function cargarJuego(id) {
  if (!JUEGOS[id]) return null;
  const { default: juego } = await import(`./${id}.js`);
  return { id, ...JUEGOS[id], ...juego };
}

export const barajar = (xs) => xs.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
