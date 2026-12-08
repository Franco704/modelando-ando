import { barajar } from './indice.js';
import { relampago } from './relampago.js';

const r = String.raw;
// [afirmación, verdadera?, explicación]
export const AFIRMACIONES = [
  [r`Según la cátedra, un sistema es un conjunto de elementos interrelacionados en función de un objetivo en común.`, true, r`Es la definición que se pide.`],
  [r`La frontera de un sistema es una línea física que se ve en la realidad.`, false, r`Es abstracta y la fija el analista según el objetivo de análisis.`],
  [r`La información reduce la entropía de un sistema.`, true, r`Miller: los sistemas se organizan por la información.`],
  [r`En la realidad existen sistemas totalmente cerrados.`, false, r`Se llama cerrados a los rígidos y programados, pero todos intercambian algo.`],
  [r`Una calculadora es un sistema determinístico complejo.`, true, r`Mecanismo complicado pero predecible (Stafford Beer).`],
  [r`El primer paso de la metodología sistémica es fijar la frontera.`, false, r`Primero se define el objetivo de análisis.`],
  [r`Una empresa con 50 empleados es mediana.`, false, r`Pequeña: de 6 a 50. Mediana desde 51.`],
  [r`Un club de fútbol con superávit puede ser una organización sin fines de lucro.`, true, r`Su objetivo es la actividad deportiva.`],
  [r`Si la producción y las horas-hombre suben un 25 %, la productividad del trabajo sube un 25 %.`, false, r`No cambia: crecen en la misma proporción.`],
  [r`El punto de equilibrio en unidades es ~CF / (p − cv)~.`, true, r`Costos fijos sobre margen de contribución unitario.`],
  [r`Una tarea del camino crítico tiene holgura cero.`, true, r`Si se atrasa, se atrasa el proyecto.`],
  [r`Koontz reemplaza "coordinar" de Fayol por "integrar el personal".`, true, r`Planear, organizar, integrar personal, dirigir y controlar.`],
  [r`El staff ordena a las unidades de línea.`, false, r`Aconseja; no tiene autoridad de mando.`],
  [r`En el entegrama, la dotación va abajo a la derecha.`, true, r`El código va abajo a la izquierda.`],
  [r`El asesor de la gerencia 11.000 se codifica 11.100.`, false, r`Se codifica 11.000/A.`],
  [r`Para la dotación, cada jefatura suma su gente más ella misma.`, true, r`Rosa S.A. da 133.`],
  [r`Un MIS sirve para decisiones no estructuradas de la alta dirección.`, false, r`Eso es un ESS; el MIS da informes periódicos al nivel medio.`],
  [r`Un CRM integra las relaciones con los proveedores.`, false, r`Con los clientes. Los proveedores son del SCM.`],
  [r`Para Hammer y Champy, la palabra más importante de la reingeniería es "procesos".`, true, r`Y la que más les cuesta a los gerentes.`],
  [r`IBM Credit bajó su ciclo de 7 días a 4 horas.`, true, r`Y despachó cien veces más negocios.`],
  [r`Un flujo de secuencia puede unir dos pools.`, false, r`Entre pools se usan flujos de mensaje.`],
  [r`Un gateway paralelo que une espera a todos los tokens.`, true, r`Recién entonces sigue con uno solo.`],
  [r`El evento de fin se dibuja con borde doble.`, false, r`Borde grueso; el doble es intermedio.`],
  [r`La regla de Descartes dice: si no se puede repetir muchas veces, no se debería hacer ni una.`, true, r`Es uno de los seis principios éticos de Laudon.`],
];

export default {
  montar(j) {
    return relampago(j, {
      banco: barajar(AFIRMACIONES).map(([a, v, por]) => ({ ok: v, por, consigna: () => j.texto(a) })),
      opciones: [[true, 'Verdadero'], [false, 'Falso']],
      pregunta: '¿Verdadero o falso?',
      unidad: 'afirmaciones',
    });
  },
};
