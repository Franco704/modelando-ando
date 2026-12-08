// Registro de laboratorios: el catálogo conoce el título; el código de cada uno se descarga al abrirlo.
// La unidad de cada uno sale del módulo que lo usa (temario/indice.js).
export const LABORATORIOS = {
  'diagrama-de-bloques': { titulo: 'Armá el diagrama de bloques' },
  retroalimentacion: { titulo: 'Retroalimentación: el termostato' },
  'metodologia-sistemica': { titulo: 'Metodología sistémica en Fresco Market' },
  'clasificador-de-sistemas': { titulo: 'Clasificá el sistema' },
  'entorno-de-la-organizacion': { titulo: 'El entorno de la organización' },
  'clasificador-de-organizaciones': { titulo: 'Clasificá la organización' },
  productividad: { titulo: 'Calculadora de productividad' },
  'punto-de-equilibrio': { titulo: 'Punto de equilibrio en el gráfico' },
  gantt: { titulo: 'Diagrama de Gantt y camino crítico' },
  departamentalizacion: { titulo: '¿Qué departamentalización es?' },
  organigrama: { titulo: 'Organigrama de Rosa S.A.' },
  'de-datos-a-informacion': { titulo: 'De datos a información' },
  'piramide-de-sistemas': { titulo: 'La pirámide de sistemas' },
  'cinco-fuerzas': { titulo: 'Las cinco fuerzas de Porter' },
  reingenieria: { titulo: 'IBM Credit: antes y después' },
  'simulador-bpmn': { titulo: 'Simulador de procesos BPMN' },
  'arma-el-proceso': { titulo: 'Armá el proceso de EANA' },
};

export async function cargarLaboratorio(id) {
  if (!LABORATORIOS[id]) return null;
  const { default: lab } = await import(`./${id}.js`);
  return { id, ...LABORATORIOS[id], ...lab };
}
