// Proyectos para el laboratorio de Gantt.
export const TP2_GANTT = {
  titulo: 'Lanzamiento de un producto (TP 2 de 2024)',
  inicio: [2024, 4, 24],
  tareas: [
    { id: 'T1', nombre: 'Investigación de mercado', dur: 15, prev: [] },
    { id: 'T2', nombre: 'Diseño de producto', dur: 35, prev: ['T1'] },
    { id: 'T3', nombre: 'Desarrollo de prototipo', dur: 70, prev: ['T2'] },
    { id: 'T4', nombre: 'Pruebas de prototipo', dur: 20, prev: ['T3'] },
    { id: 'T5', nombre: 'Producción de material de marketing', dur: 38, prev: ['T2'] },
    { id: 'T6', nombre: 'Campaña de marketing', dur: 50, prev: ['T5'] },
    { id: 'T7', nombre: 'Ensamblaje del producto', dur: 45, prev: ['T3'] },
    { id: 'T8', nombre: 'Entrenamiento del personal de ventas', dur: 28, prev: ['T6'] },
    { id: 'T9', nombre: 'Lanzamiento del producto', dur: 10, prev: ['T4', 'T7', 'T8'] },
  ],
};
