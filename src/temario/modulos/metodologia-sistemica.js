const r = String.raw;

export default {
  intro: r`La **metodología sistémica** de Gero Levaggi es la herramienta para describir un sistema en orden y sin perderse. Son cinco pasos, siempre los mismos, y el TP 1 y el final los piden "en forma ordenada y consecutiva". Acá están con el ejemplo resuelto por la cátedra: **La Panadería**.`,
  teoria: [
    {
      id: 'pasos', titulo: 'Los cinco pasos',
      texto: r`1. **Definir el objetivo de análisis.** Para qué se estudia el sistema. Un mismo sistema real admite muchas descripciones; el objetivo fija el tipo y el detalle de la información que se busca.
2. **Fijar la frontera del sistema.** Qué subsistemas (procesos) quedan adentro y cuáles en el entorno, para no describir un sistema demasiado grande para el objetivo.
3. **Describir los parámetros y el entorno.** Entradas, salidas, función proceso (los subsistemas con su misión, actividades y tareas), retroalimentación y entorno, siempre en función del objetivo del paso 1.
4. **Efectuar representaciones.** Mostrar las interacciones entre los subsistemas, es decir, la estructura: diagramas de bloques, esquemas, flujos o ecuaciones.
5. **Definir el objetivo del sistema y la función criterio.** El objetivo responde al **qué** quiere lograr el sistema; la función criterio, al **cómo se mide** si se logró.

> Truco de Levaggi para el paso 2: ante cada factor preguntate "¿se puede modificar desde el sistema?". Si la respuesta es **no**, ese factor queda **fuera** de la frontera, en el entorno.`,
    },
    {
      id: 'panaderia', titulo: 'El ejemplo de la cátedra: La Panadería',
      texto: r`**Paso 1.** Objetivo de análisis: *conocer el nivel de productividad laboral*.

**Paso 2.** Adentro de la frontera: el proceso productivo de las medialunas, el proceso productivo del pan y el control de asistencia del personal. En el entorno: cómo se elabora la materia prima, los otros productos (masas, tortas), compras, ventas, la situación financiera y contable y el resto de las actividades de Recursos Humanos.

**Paso 3.** Para cada subsistema, su misión, sus actividades (agrupan tareas con un mismo fin) y sus tareas (las acciones). Las medialunas pasan por preparado, amasado, extrusado, plegado, laminado, corte, doblado, congelado y cocción; la salida de cada actividad es la entrada de la siguiente (*entradas seriadas*).

| Parámetro | Medialunas |
|---|---|
| Entradas | Materia prima, envases, energía eléctrica, gas, balanza, maquinarias, freezer, recetas, valores de configuración de las máquinas, trabajadores |
| Salidas | Medialunas envasadas, cantidad producida, residuos |
| Retroalimentación | Condiciones de descanso (2 h a 4 °C), de los cornetes (60 a 180 min a 15 °C), de congelado (−20 °C) y de cocción (25 min a 180-200 °C); masa para reproceso de recorte |

Las interrelaciones: la salida "trabajadores presentes" del control de asistencia es entrada de los dos procesos productivos.

**Paso 4.** El diagrama de bloques de cada proceso y del sistema total.

**Paso 5.** Objetivo del sistema: *mejorar la productividad laboral*. Función criterio: *en los próximos 6 meses* (criterio de relación temporal, dinámico, porque incluye la variable tiempo).`,
    },
    {
      id: 'criterio', titulo: 'La función criterio',
      texto: r`Es la especificación clara de **cómo se evaluará** si el sistema alcanzó su objetivo. Sin ella, el objetivo no es operativo: no se puede medir el desempeño.

Levaggi clasifica los modelos (y por eso la función criterio) según:

| Criterio | Tipos | Ejemplo |
|---|---|---|
| Función | Descriptivo, predictivo, normativo | Describir; ~F = m·a~ predice; una ley laboral recomienda |
| Naturaleza | Físicos, abstractos | Una estatua; un teorema |
| Relación temporal | Estáticos, dinámicos | Un mapa; una ecuación con la variable tiempo |
| Estructura | Icónico, analógico, simbólico | Maqueta; planta piloto; modelo de stocks |
| Relación de certeza | Determinístico, probabilístico | Un software; el pronóstico del tiempo |

> Ojo con el paso 5: el objetivo **explícito** de una organización puede no coincidir con el que surge del análisis. Una empresa que dice buscar "crecer en utilidades" puede estar, en los hechos, haciendo crecer sus activos. Para distinguirlos se usa el *principio de primacía*: ¿sacrificaría otras metas por el objetivo formulado?`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'TP 1 de 2024, objetivo a', lab: 'metodologia-sistemica',
      enunciado: r`Supermercado **Fresco Market**. Objetivo de análisis: *conocer posibles cuellos de botella o ineficiencias que estén retrasando la atención al cliente*. Fijá la frontera (paso 2).`,
      pasos: [
        r`Preguntá por cada proceso si influye en la demora de la atención y si se puede modificar desde el súper.`,
        r`**Adentro**: atención al cliente, línea de cajas (registro, cobro en efectivo y con POS, tickets, embolsado) y reposición (si falta un precio o una góndola está vacía, el cliente espera).`,
        r`**En el entorno**: las emisoras de tarjetas y el procesador (el súper no puede cambiarlas), los proveedores, el gerenciamiento en lo que no toca a las cajas (presupuestos), compras y la parte contable.`,
      ],
      respuesta: r`Frontera: atención al cliente + línea de cajas + reposición. Lo que no se puede modificar desde el súper (Visa, MasterCard, bancos, proveedores) va al entorno.`,
    },
    {
      id: 'e2', fuente: 'TP 1 de 2024',
      enunciado: r`Para el mismo objetivo, escribí el objetivo del sistema y una función criterio (paso 5).`,
      pasos: [
        r`El objetivo responde al **qué**: *reducir el tiempo de espera de los clientes en la línea de cajas*.`,
        r`La función criterio responde al **cómo se mide**: *que el tiempo de espera promedio baje a menos de 5 minutos en los próximos 3 meses*.`,
      ],
      respuesta: r`Es un criterio dinámico (incluye el tiempo) y medible. "Mejorar la atención" sola no alcanza: no se puede verificar.`,
    },
    {
      id: 'e3', fuente: 'Levaggi',
      enunciado: r`Estás analizando una **verdulería** para mejorar su rentabilidad. ¿Las lluvias que arruinan la cosecha van adentro o afuera de la frontera?`,
      pasos: [r`Pregunta de Levaggi: ¿se puede modificar desde la verdulería? No.`, r`Entonces es un factor del **entorno**: influye (sube los precios de compra) pero no se controla.`],
      respuesta: r`Afuera, en el entorno.`,
    },
    {
      id: 'e4', fuente: 'Cuadernillo U1',
      enunciado: r`En La Panadería, ¿por qué "las ventas" quedaron en el entorno, si son tan importantes para el negocio?`,
      pasos: [r`El objetivo de análisis es **la productividad laboral**: cuánto se produce por hora de trabajo.`, r`Las ventas no cambian cuánto produce un trabajador por hora; incluirlas agrandaría el sistema sin aportar al objetivo.`],
      respuesta: r`Porque la frontera se fija según el objetivo de análisis, no según la importancia general del proceso.`,
    },
    {
      id: 'e5', fuente: 'Final del 21/03/2025, ejercicio 1',
      enunciado: r`EANA (la empresa que gestiona la navegación aérea). Objetivo de análisis: *analizar la información de la gestión operativa para monitorear en tiempo real la eficacia del tránsito aéreo y la infraestructura tecnológica asociada*. ¿Qué procesos dejarías adentro de la frontera?`,
      pasos: [
        r`Los que producen o usan información operativa en tiempo real: la gestión del tránsito aéreo (control y monitoreo de vuelos), el mantenimiento de radares y equipos tecnológicos y la seguridad operacional (gestión de riesgos, monitoreo de estándares, reporte de incidentes).`,
        r`En el entorno: administración y finanzas (liquidaciones, presupuesto) y recursos humanos (haberes, capacitación), las aerolíneas, la ANAC y el clima.`,
      ],
      respuesta: r`Adentro: tránsito aéreo, infraestructura tecnológica y seguridad operacional. Afuera: finanzas, RR. HH. y los actores externos.`,
    },
  ],
  preguntas: [
    { id: 'm03-q1', p: r`¿Cuál es el primer paso de la metodología sistémica?`, opciones: ['Dibujar el diagrama de bloques', 'Definir el objetivo de análisis', 'Fijar la frontera', 'Definir la función criterio'], ok: 1, por: r`Todo lo demás depende de para qué se analiza el sistema.` },
    { id: 'm03-q2', p: r`La función criterio responde a…`, opciones: ['qué quiere lograr el sistema en el largo plazo según su misión', 'cómo se mide si se logró el objetivo', 'dónde está la frontera', 'quién es el analista'], ok: 1, por: r`El objetivo es el qué; la función criterio, el cómo se evalúa.` },
    { id: 'm03-q3', p: r`Según Levaggi, un factor que NO se puede modificar desde el sistema…`, opciones: ['queda dentro de la frontera', 'queda en el entorno', 'es una salida', 'es retroalimentación'], ok: 1, por: r`Es la pregunta práctica para fijar la frontera.` },
    { id: 'm03-q4', p: r`El diagrama de bloques corresponde al paso…`, opciones: ['2', '3', '4', '5'], ok: 2, por: r`Paso 4: efectuar representaciones de los parámetros.` },
    { id: 'm03-q5', p: r`"Mejorar la productividad laboral en los próximos 6 meses": ¿qué parte es la función criterio?`, opciones: ['Mejorar', 'La productividad laboral', 'En los próximos 6 meses', 'Toda la frase'], ok: 2, por: r`Es un criterio de relación temporal, dinámico.` },
    { id: 'm03-q6', p: r`Dos analistas con objetivos de análisis distintos sobre el mismo súper…`, opciones: ['llegan siempre a la misma descripción', 'pueden fijar fronteras distintas', 'tienen que usar los mismos subsistemas', 'no pueden usar la metodología'], ok: 1, por: r`La descripción depende del objetivo de análisis.` },
    { id: 'm03-q7', p: r`En La Panadería, "trabajadores presentes" es salida del control de asistencia y…`, opciones: ['salida del sistema total solamente', 'entrada de los procesos productivos', 'parte del entorno', 'retroalimentación'], ok: 1, por: r`Así se muestran las interrelaciones entre subsistemas.` },
  ],
};
