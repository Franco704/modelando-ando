const r = String.raw;

export default {
  intro: r`**BPMN** (*Business Process Model and Notation*) es el estándar para dibujar procesos de negocio de forma rigurosa y fácil de leer. El material es la *Guía de referencia y modelado BPMN* de White y Miers. Este módulo presenta sus elementos: eventos, actividades, gateways, conectores, swimlanes y artefactos. En el simulador podés hacer correr el **token** por un proceso y elegir el camino en cada gateway.`,
  teoria: [
    {
      id: 'flujo', titulo: 'Objetos de flujo: eventos, actividades y gateways',
      texto: r`| Elemento | Forma | Qué representa |
|---|---|---|
| **Evento de inicio** | Círculo de borde **fino** | Dónde arranca el proceso. Puede tener un disparador: mensaje (sobre), temporizador (reloj), señal, condicional |
| **Evento intermedio** | Círculo de borde **doble** | Algo que pasa durante el proceso: esperar un mensaje, un plazo, un error |
| **Evento de fin** | Círculo de borde **grueso** | Dónde termina un camino. Puede haber varios |
| **Tarea** | Rectángulo redondeado | Un trabajo atómico, que no se descompone |
| **Subproceso** | Rectángulo redondeado con **+** abajo | Una actividad compuesta, que se abre en su propio diagrama. *Embebido* (parte del proceso padre) o *reutilizable* (un proceso independiente que se llama) |
| **Gateway** | Rombo | Divide o une caminos |

### Los gateways

| Gateway | Marca | Al dividir | Al unir |
|---|---|---|---|
| **Exclusivo** (XOR) | Vacío o con **X** | Sigue **uno solo** de los caminos, según una condición | Deja pasar cada token que llega |
| **Paralelo** (AND) | **+** | Sigue **todos** los caminos a la vez | **Espera** a que lleguen todos |
| **Inclusivo** (OR) | **O** (círculo) | Sigue **uno o más** caminos | Espera a los que se activaron |
| **Basado en eventos** | Pentágono en círculo | Sigue el camino del **primer evento** que ocurra | |
| **Complejo** | **✱** | Condiciones a medida | |

> Las salidas de un gateway exclusivo se rotulan con la respuesta (*Sí / No*, *Aprobada / Rechazada*). El rombo lleva una pregunta.`,
    },
    {
      id: 'conectores', titulo: 'Conectores, swimlanes y artefactos',
      texto: r`### Conectores

| Conector | Línea | Une |
|---|---|---|
| **Flujo de secuencia** | Continua con flecha llena | Elementos del **mismo** pool, en el orden en que se ejecutan |
| **Flujo de mensaje** | **Discontinua** con círculo al inicio y flecha vacía | Elementos de **pools distintos** (dos participantes) |
| **Asociación** | **Punteada** | Un artefacto (dato, anotación) con un elemento de flujo |

### Swimlanes

- **Pool**: un participante del proceso (una empresa, el cliente). Un flujo de secuencia **no puede** cruzar de un pool a otro: para comunicarse se usan mensajes.
- **Carril** (*lane*): una subdivisión del pool, por lo general un rol o un área (Ventas, Depósito, Gerencia). El flujo de secuencia sí cruza carriles.

### Artefactos

- **Objeto de datos**: un documento o dato que una actividad usa o produce (la hoja con la esquina doblada).
- **Grupo**: un recuadro punteado redondeado que agrupa elementos para documentar; no cambia el flujo.
- **Anotación de texto**: un comentario abierto con un corchete.`,
    },
    {
      id: 'token', titulo: 'El token y las categorías de procesos',
      texto: r`Para leer un diagrama se imagina un **token** (una ficha) que nace en el evento de inicio y recorre los flujos de secuencia:

- En una tarea, espera a que el trabajo se haga y sigue.
- En un **XOR**, va por **una** salida.
- En un **AND** que divide, se **multiplica** en un token por cada salida; en el AND que une, se **espera** a que lleguen todos para seguir con uno solo.
- En un evento de fin, el token se **consume**. El proceso termina cuando no queda ningún token.

### Categorías de procesos (White y Miers)

| Categoría | Qué muestra |
|---|---|
| **Orquestación** | El proceso interno de **un** participante, con un pool (o sin pool explícito) y sus carriles |
| **Coreografía** | Solo las **interacciones** entre participantes (el intercambio de mensajes), sin el detalle interno de nadie |
| **Colaboración** | **Dos o más pools**, cada uno con su proceso, conectados por flujos de mensaje |

> "Todos los modelos son erróneos, algunos son útiles": un diagrama no tiene que tener todo, tiene que servir para comunicar el proceso.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'White y Miers, cap. 9', lab: 'simulador-bpmn',
      enunciado: r`En el proceso de cobro en caja de Fresco Market, después de registrar los productos hay un gateway "¿Forma de pago?" con dos salidas: Efectivo y Tarjeta. ¿Qué tipo de gateway es y cuántos tokens salen?`,
      pasos: [r`El cliente paga de **una** forma u otra: es una elección exclusiva.`, r`Gateway **exclusivo (XOR)**; sale **un** token, por la rama elegida.`],
    },
    {
      id: 'e2', fuente: 'White y Miers, cap. 9', lab: 'simulador-bpmn',
      enunciado: r`En un pedido mayorista, una vez aprobado hay que **facturar** y **preparar la mercadería**, a la vez, y despachar cuando las dos estén listas. ¿Qué gateways usás?`,
      pasos: [r`Un **AND** que divide después de aprobar: salen dos tokens, uno a cada tarea.`, r`Un **AND** que une antes de despachar: espera los dos tokens.`, r`Si se usara un XOR para unir, el despacho se haría dos veces (una por token).`],
    },
    {
      id: 'e3', fuente: 'White y Miers, cap. 12',
      enunciado: r`El súper le manda una orden de compra al proveedor, que es otra empresa con su propio proceso. ¿Qué conector usás y por qué no un flujo de secuencia?`,
      pasos: [r`Son **dos participantes**: van en **pools distintos**.`, r`Entre pools solo se usan **flujos de mensaje** (línea discontinua). El flujo de secuencia no puede cruzar pools: el súper no controla el orden de trabajo del proveedor.`],
      respuesta: r`Un flujo de mensaje. Es un diagrama de colaboración.`,
    },
    {
      id: 'e4', fuente: 'White y Miers, cap. 8',
      enunciado: r`Identificá el tipo de evento: (a) "llega el pedido del cliente" al principio, (b) "esperar 48 horas la respuesta del proveedor" en el medio, (c) "solicitud rechazada" al final de una rama.`,
      pasos: [r`(a) Evento de **inicio** de tipo mensaje (borde fino).`, r`(b) Evento **intermedio** temporizador (borde doble).`, r`(c) Evento de **fin** (borde grueso).`],
    },
    {
      id: 'e5', fuente: 'White y Miers, cap. 10',
      enunciado: r`En el proceso de afectación del espacio aéreo de EANA hay cuatro roles: solicitante, área de evaluación, área responsable y personal operativo. ¿Cómo los representás?`,
      pasos: [
        r`Si todo se modela desde EANA, un **pool** con un **carril** por área (orquestación). El solicitante puede ser un carril más, como en el laboratorio, para simplificar.`,
        r`Si se quiere mostrar que el solicitante es externo, va en **otro pool** y se comunica con EANA por **flujos de mensaje** (colaboración).`,
      ],
    },
  ],
  preguntas: [
    { id: 'm19-q1', p: r`Un evento de fin se dibuja como un círculo de borde…`, opciones: ['fino', 'doble', 'grueso', 'punteado'], ok: 2, por: r`Fino = inicio, doble = intermedio.` },
    { id: 'm19-q2', p: r`El gateway que sigue todos los caminos a la vez es el…`, opciones: ['exclusivo', 'paralelo', 'inclusivo', 'basado en eventos'], ok: 1, por: r`Su marca es un +.` },
    { id: 'm19-q3', p: r`Entre dos pools se usa…`, opciones: ['flujo de secuencia', 'flujo de mensaje', 'asociación', 'un gateway'], ok: 1, por: r`El flujo de secuencia no cruza pools.` },
    { id: 'm19-q4', p: r`Un subproceso se distingue de una tarea por…`, opciones: ['ser un rombo', 'el + en la base', 'el borde grueso', 'estar en otro pool'], ok: 1, por: r`Se puede abrir en su propio diagrama.` },
    { id: 'm19-q5', p: r`Un objeto de datos se une a una tarea con…`, opciones: ['un flujo de secuencia', 'un flujo de mensaje', 'una asociación', 'un carril'], ok: 2, por: r`Línea punteada.` },
    { id: 'm19-q6', p: r`¿Cuántos tokens salen de un gateway paralelo con tres salidas?`, opciones: ['1', '2', '3', '0'], ok: 2, por: r`Uno por cada salida.` },
    { id: 'm19-q7', p: r`El diagrama que solo muestra los mensajes entre participantes es una…`, opciones: ['orquestación', 'coreografía', 'colaboración', 'subproceso'], ok: 1, por: r`Sin el detalle interno de nadie.` },
  ],
};
