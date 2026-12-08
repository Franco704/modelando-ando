const r = String.raw;

export default {
  intro: r`Una empresa o una institución es un **sistema abierto**: toma recursos del entorno, los transforma y le devuelve bienes, servicios y residuos. Este módulo junta la definición de organización (Mercau y Laudon), sus componentes, los elementos comunes que la orientan (visión, misión, políticas...) y el entorno en el que compite, incluida la globalización.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Qué es una organización',
      texto: r`> Las empresas e instituciones son organizaciones sociales que tienen por objetivo la administración y organización de una cantidad limitada de recursos, puestos a su disposición dentro de un medio social, para alcanzar objetivos propios (Mercau).

La definición se parece a la de sistema: por eso se las estudia con la TGS. Laudon da dos miradas:

| Definición | Qué destaca |
|---|---|
| **Técnica (microeconómica)** | Estructura social formal y estable que toma recursos del entorno (capital, trabajo) y los procesa para producir bienes y servicios que el entorno consume |
| **Conductual** | Conjunto de derechos, privilegios, obligaciones y responsabilidades que con el tiempo llega a un equilibrio a través del conflicto y su resolución. Mira el interior: grupos, valores, hábitos informales, acuerdos no escritos |

### Los cinco componentes (y la analogía con el cuerpo)

| Componente | Es como… |
|---|---|
| Medios materiales (dinero, equipos, terreno) | el esqueleto: sostén y forma, pero inerte |
| Medios inmateriales (estructura, sistemas de registro, información y control) | el sistema nervioso |
| Plantel humano | los músculos |
| Administrador(es) | el cerebro: sin él, el resto no actúa como sistema |
| Medios tecnológicos (técnicas de producción) | los conocimientos y la cultura |

### Los circuitos de información

- **Descendente**: órdenes, instrucciones y planes que activan las entradas y el proceso. Al bajar por la jerarquía se **multiplica**.
- **Ascendente**: los resultados (la retroalimentación). Al subir se **sintetiza**, hasta llegar condensada al máximo centro de decisión.`,
    },
    {
      id: 'componentes', titulo: 'Objetivos, visión, misión y compañía',
      texto: r`| Elemento | Qué es | Ejemplo (Sancor) |
|---|---|---|
| **Visión** | Cómo se ve la organización en el futuro, a largo plazo | "Ser líderes en el sector lácteo nacional, con fuerte proyección internacional…" |
| **Misión** | El propósito, la razón de ser: el *qué hacer* (¿qué?, ¿a quién?, ¿para qué?) | "Agregar valor a la leche para beneficio de los asociados" |
| **Objetivos** | Los fines concretos que se quieren alcanzar | Aumentar las ventas un 10 % este año |
| **Políticas** | Lineamientos generales que guían las decisiones y fijan sus límites. Expresas o implícitas (en Argentina, casi todas implícitas) | "La calidad es una prioridad" |
| **Estrategia** | Cómo se ajusta al entorno para sobrevivir y crecer. *Corporativa*: en qué sectores competir. *Competitiva*: cómo competir dentro del sector | Coca-Cola reduce el azúcar y lanza envases más chicos |
| **Valores** | Criterios de decisión y promotores de comportamiento; dan identidad | Trabajo en equipo, innovación, sustentabilidad |
| **Programas** | Actividades, recursos y plazos con presupuesto para un curso de acción | Programa anual de capacitación |
| **Planes** | Cursos de acción a los que se ajustan los niveles directivos y operativos | Plan de comunicación estratégica |
| **Procedimientos** | Serie de pasos coordinados para una operación (propósito, alcance, definiciones, referencias, responsabilidades, requerimientos, anexos) | Procedimiento de transporte en 7 pasos |
| **Normas o reglas** | Acciones exigidas o prohibidas, sin libertad ni orden temporal | "No fumar" |
| **Recursos** | Lo que se usa para lograr los objetivos: humanos, materiales, financieros, tecnológicos | |

> Regla vs. procedimiento: un procedimiento es una serie ordenada de reglas; una regla sola no tiene orden en el tiempo.`,
    },
    {
      id: 'entorno', titulo: 'El entorno de la organización',
      texto: r`**Macroambiente**: factores que influyen en todas o casi todas las organizaciones de un país o región.

- **Político-legal**: gobierno, leyes, políticas fiscales y de comercio exterior.
- **Económico**: cómo se asignan los recursos; inflación y tasas de interés.
- **Natural (ecosistema)**: recursos renovables (madera) y no renovables (petróleo).
- **Demografía**: cantidad de hogares, edades, educación.
- **Sociocultural**: cómo piensa y se comporta la gente.
- Todos condicionan y son condicionados por la **tecnología**.

**Ambiente competitivo**: las organizaciones específicas con que interactúa. Clientes, competencia directa (Aerolíneas vs. otra aerolínea), competencia indirecta (la aerolínea vs. los micros), competencia potencial y estructura de distribución y venta.

### Los cuatro tipos de entorno

La incertidumbre sale de dos ejes: **complejidad** (cuántos factores hay que atender) y **dinamismo** (cuánto cambian).

| | Estable | Dinámico |
|---|---|---|
| **Simple** | Tipo I: estructuras burocráticas y mecanicistas, tareas repetitivas. *Ensambladora de autos* | Tipo II: sin procedimientos rígidos, enfoque humanista, centralización. *Instituto de investigación* |
| **Complejo** | Tipo III: burocracia media, inflexible al cambio, descentralizada. *Aseguradora* | Tipo IV: pequeñas unidades adaptables, muy descentralizada. *Consultora* |`,
    },
    {
      id: 'globalizacion', titulo: 'Globalización',
      texto: r`Es el proceso de integración de los mercados nacionales en un mercado global. Lo impulsaron la tecnología y la baja abrupta de los costos y tiempos de transporte; se concreta en tratados de libre comercio (Mercosur, Unión Europea) y da origen a la empresa **multinacional**, que produce cada parte donde resulta más eficiente.

Tres factores interrelacionados:

- **Proximidad**: los gerentes trabajan cerca de más clientes, competidores, proveedores y reguladores gracias a las comunicaciones.
- **Ubicación**: las operaciones se distribuyen por varios países (diseñar en Estados Unidos, fabricar en Singapur, vender en todo el mundo).
- **Actitud**: una disposición abierta y curiosa a administrar internacionalmente.

La **competitividad** es la posición de un competidor respecto de otros. Porter la mide mirando hacia adelante (preparación para competir: costo y formación de la mano de obra) o del pasado al presente (participación en el mercado mundial, nivel de vida).`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Final del 21/03/2025, ejercicio 2', lab: 'entorno-de-la-organizacion',
      enunciado: r`Para **EANA** (navegación aérea), identificá elementos del contexto externo e interno.`,
      pasos: [
        r`**Interno**: las gerencias (operaciones de tránsito aéreo, infraestructura y mantenimiento de radares, seguridad operacional, administración y finanzas, RR. HH.), los controladores, los radares y sistemas, la información operativa.`,
        r`**Externo competitivo/específico**: aerolíneas y pilotos (clientes), la ANAC (regulador), proveedores de equipos y repuestos, aeropuertos.`,
        r`**Macroambiente**: el político-legal (EANA es una sociedad del Estado; normas de la OACI), el económico (presupuesto, tipo de cambio para importar radares), el tecnológico (nuevos sistemas de vigilancia), el natural (clima).`,
      ],
    },
    {
      id: 'e2', fuente: 'Cuadernillo U2',
      enunciado: r`Clasificá cada frase de una software factory tucumana: (a) "Ser la empresa de software de referencia del NOA en 2030", (b) "Desarrollamos software a medida para pymes del NOA, para que trabajen mejor", (c) "Todo cambio en producción pasa por revisión de código", (d) "Prohibido instalar programas sin licencia".`,
      pasos: [r`(a) Proyección a largo plazo: **visión**.`, r`(b) Qué, a quién y para qué: **misión**.`, r`(c) Lineamiento general que guía decisiones: **política**.`, r`(d) Acción prohibida, sin libertad: **norma o regla**.`],
    },
    {
      id: 'e3', fuente: 'Cuadernillo U2',
      enunciado: r`¿En qué tipo de entorno opera una **startup de inteligencia artificial**? ¿Y una fábrica de ladrillos?`,
      pasos: [r`La startup enfrenta muchos factores (regulación, competidores globales, talento, tecnología) que cambian todo el tiempo: **complejo y dinámico** (tipo IV).`, r`La ladrillera tiene pocos factores y cambian poco: **simple y estable** (tipo I).`],
    },
    {
      id: 'e4', fuente: 'Cuadernillo U2',
      enunciado: r`Para una aerolínea, clasificá: (a) otra aerolínea, (b) la empresa de micros de larga distancia, (c) una suba de la tasa de interés, (d) una nueva ley de derechos del pasajero.`,
      pasos: [r`(a) Competencia **directa**.`, r`(b) Competencia **indirecta**: cubre la misma necesidad con otro servicio.`, r`(c) Macroambiente **económico**.`, r`(d) Macroambiente **político-legal**.`],
    },
    {
      id: 'e5', fuente: 'Cuadernillo U2',
      enunciado: r`En un súper, el gerente general recibe un informe con "ventas del mes: +4 %, faltantes: 12 productos". Más abajo, el repositor recibe "reponer las 12 góndolas antes de las 9". ¿Qué circuitos de información ves?`,
      pasos: [r`El informe resumido es el circuito **ascendente**: sintetiza los resultados para la alta dirección.`, r`La orden al repositor es el circuito **descendente**: se multiplica en instrucciones concretas al bajar.`],
    },
  ],
  preguntas: [
    { id: 'm07-q1', p: r`La definición conductual de organización de Laudon destaca…`, opciones: ['la función de producción que combina capital y trabajo', 'derechos, obligaciones y equilibrio a través del conflicto', 'el capital y el trabajo', 'los precios'], ok: 1, por: r`Mira el interior: grupos, valores, hábitos informales.` },
    { id: 'm07-q2', p: r`En la analogía con el cuerpo, el administrador es…`, opciones: ['el esqueleto', 'los músculos', 'el cerebro', 'el sistema nervioso'], ok: 2, por: r`Sin él, los otros componentes no actúan como sistema.` },
    { id: 'm07-q3', p: r`"Agregar valor a la leche para beneficio de los asociados" es una…`, opciones: ['visión', 'misión', 'política', 'estrategia corporativa'], ok: 1, por: r`Es la razón de ser: el qué hacer.` },
    { id: 'm07-q4', p: r`Al subir por la jerarquía, la información…`, opciones: ['se multiplica', 'se sintetiza', 'desaparece', 'se vuelve una orden'], ok: 1, por: r`El circuito ascendente llega condensado al centro de decisión.` },
    { id: 'm07-q5', p: r`Una compañía aseguradora opera, según el cuadernillo, en un entorno…`, opciones: ['simple y estable', 'simple y dinámico', 'complejo y estable', 'complejo y dinámico'], ok: 2, por: r`Tipo III: burocracia media, inflexible al cambio.` },
    { id: 'm07-q6', p: r`¿Cuál NO es uno de los tres factores de la globalización?`, opciones: ['Proximidad', 'Ubicación', 'Actitud', 'Centralización'], ok: 3, por: r`Son proximidad, ubicación y actitud.` },
    { id: 'm07-q7', p: r`Las empresas de micros, para una aerolínea, son…`, opciones: ['competencia directa', 'competencia indirecta', 'clientes', 'proveedores'], ok: 1, por: r`Cubren la misma necesidad con otro servicio.` },
  ],
};
