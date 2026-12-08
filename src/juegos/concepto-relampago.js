import { barajar } from './indice.js';
import { relampago } from './relampago.js';

const r = String.raw;
const OPCIONES = [['totalidad', 'Totalidad'], ['homeostasis', 'Homeostasis'], ['entropia', 'Entropía'], ['sinergia', 'Sinergia'], ['recursividad', 'Recursividad'], ['equifinalidad', 'Equifinalidad'], ['isomorfismo', 'Isomorfismo'], ['morfogenesis', 'Morfogénesis']];
const CASOS = [
  [r`El cuerpo mantiene los 36,7 °C aunque afuera haga frío.`, 'homeostasis', r`Equilibrio dinámico ante cambios del entorno.`],
  [r`Una fábrica que nunca hace mantenimiento se va deteriorando hasta parar.`, 'entropia', r`Tendencia al desgaste y al desorden.`],
  [r`Cinco programadores coordinados terminan un sistema que ninguno haría solo.`, 'sinergia', r`El todo es más que la suma de las partes.`],
  [r`La sucursal es parte de la cadena, que es parte del grupo empresario.`, 'recursividad', r`Sistemas formados por sistemas.`],
  [r`Dos alumnos aprueban el final: uno con resúmenes y otro con ejercicios.`, 'equifinalidad', r`Mismo resultado por caminos distintos.`],
  [r`Un simulador de vuelo reproduce el comportamiento de un avión.`, 'isomorfismo', r`Un modelo con la misma forma que el original.`],
  [r`Un videoclub cierra y reabre como café con juegos de mesa.`, 'morfogenesis', r`Cambia su estructura para adaptarse.`],
  [r`Se rompe el POS y crece la fila, se demora la reposición y se enoja el cliente.`, 'totalidad', r`Un cambio en una parte afecta a todas.`],
  [r`El termostato prende la caldera cuando la temperatura baja.`, 'homeostasis', r`Mantiene el equilibrio con retroalimentación.`],
  [r`Una empresa que no se actualiza pierde clientes y orden con los años.`, 'entropia', r`La información (actualizarse) la frenaría.`],
  [r`Célula → órgano → persona → grupo → organización.`, 'recursividad', r`Cada nivel es un sistema.`],
  [r`Un respirador artificial cumple la función de los pulmones.`, 'isomorfismo', r`El ejemplo del cuadernillo.`],
  [r`Se puede pagar con efectivo o con tarjeta y en los dos casos el cliente se lleva la compra.`, 'equifinalidad', r`El mismo estado final desde caminos distintos.`],
  [r`Un banco se reestructura por completo para competir con las billeteras virtuales.`, 'morfogenesis', r`Compara lo obtenido con lo deseado y cambia su estructura.`],
  [r`Un equipo de fútbol con buenos jugadores pero sin juego colectivo pierde con uno más modesto pero unido.`, 'sinergia', r`La sinergia del otro equipo vale más que los talentos sueltos.`],
];

export default {
  montar(j) {
    return relampago(j, {
      banco: barajar(CASOS).map(([caso, ok, por]) => ({ consigna: () => j.texto(caso), ok, por })),
      opciones: OPCIONES, pregunta: '¿Qué concepto de la TGS ilustra?', unidad: 'casos',
    });
  },
};
