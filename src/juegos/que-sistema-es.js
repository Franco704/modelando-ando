import { barajar } from './indice.js';
import { relampago } from './relampago.js';

const CASOS = [
  ['Registra cada venta en la caja del súper', 'TPS', 'Transacciones rutinarias.'],
  ['Informe mensual de ventas por sucursal para los gerentes', 'MIS', 'Resumen periódico de los TPS.'],
  ['Simula qué pasa con la ganancia si se baja el precio un 10 %', 'DSS', '"¿Qué pasa si…?": apoyo a decisiones.'],
  ['Tablero del directorio con participación de mercado y tendencias', 'ESS', 'Alta dirección, datos externos.'],
  ['Liquidación de sueldos', 'TPS', 'Proceso estructurado y repetitivo.'],
  ['Reserva de pasajes de una aerolínea', 'TPS', 'Registra transacciones.'],
  ['Elige la mejor ruta de reparto según el tráfico y las entregas del día', 'DSS', 'Modelo para una decisión semiestructurada.'],
  ['Informe semanal de ausentismo por área', 'MIS', 'Informe fijo para mandos medios.'],
  ['Pronóstico de cinco años para decidir si abrir una planta en otro país', 'ESS', 'Decisión estratégica no estructurada.'],
  ['Control de stock que descuenta cada salida del depósito', 'TPS', 'Registra movimientos.'],
  ['Comparación del presupuesto contra lo gastado por departamento, cada mes', 'MIS', 'Control gerencial periódico.'],
  ['Herramienta para estimar cuántos controladores asignar según el pronóstico de vuelos', 'DSS', 'Análisis de escenarios.'],
];

export default {
  montar(j) {
    return relampago(j, {
      banco: barajar(CASOS).map(([c, ok, por]) => ({ consigna: () => j.h('p', { class: 'juego__fragmento' }, c), ok, por })),
      opciones: [['TPS', 'TPS'], ['MIS', 'MIS'], ['DSS', 'DSS'], ['ESS', 'ESS']],
      pregunta: '¿Qué tipo de sistema es, según Laudon?', unidad: 'sistemas',
    });
  },
};
