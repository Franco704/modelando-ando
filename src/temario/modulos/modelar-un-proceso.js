const r = String.raw;

export default {
  intro: r`Saber los símbolos no alcanza: en el final hay que **pasar un relato a un diagrama** (ejercicio 5, "Afectación del espacio aéreo", 1,50 puntos). Este módulo da un método de cinco pasos, los errores que más se corrigen y el proceso de EANA resuelto. En el laboratorio lo armás vos, paso a paso.`,
  teoria: [
    {
      id: 'metodo', titulo: 'Del relato al diagrama en cinco pasos',
      texto: r`1. **Participantes y roles.** Subrayá quién hace cada cosa. Cada rol es un **carril**; cada organización independiente, un **pool**.
2. **Inicio y fin.** ¿Qué dispara el proceso? (un pedido, una solicitud, una fecha). ¿Cómo puede terminar? Puede haber más de un fin.
3. **Tareas.** Cada verbo de acción es una tarea, escrita como **verbo en infinitivo + objeto**: *Revisar documentación*, *Emitir factura*. Va en el carril de quien la hace.
4. **Decisiones.** Cada "si… / si no…" es un **gateway exclusivo** con una pregunta y salidas rotuladas. Cada "al mismo tiempo" o "mientras tanto" es un **paralelo**.
5. **Conectar y revisar.** Uní todo con flujos de secuencia, sumá los datos (documentos) con asociaciones y recorré el diagrama con un token imaginario: ¿hay caminos que no terminan? ¿Tareas sin entrada?`,
    },
    {
      id: 'errores', titulo: 'Los errores que más se corrigen',
      texto: r`| Error | Corrección |
|---|---|
| Tareas con sustantivos ("Factura", "Revisión") | Verbo + objeto: "Emitir factura" |
| Un rombo sin pregunta o salidas sin rótulo | "¿Cumple los requisitos?" con *Sí* y *No* |
| Usar el gateway para "juntar" dos tareas paralelas con un XOR | Si se abrió con AND, se cierra con AND |
| Un flujo de secuencia que cruza de un pool a otro | Flujo de mensaje (discontinuo) |
| Caminos que no llegan a ningún fin, o tareas sin flujo de entrada | Todo elemento (salvo el inicio) tiene una entrada y todo (salvo el fin) una salida |
| Meter en una tarea una decisión ("Revisar y aprobar o rechazar") | Separar en una tarea y un gateway |
| Poner las tareas en el carril equivocado | El carril es de quien **hace** la tarea, no de quien la pide |
| Un bucle de corrección que no vuelve a revisarse | La corrección vuelve a la tarea de revisión |

> La guía de White y Miers insiste en que suele haber **más de una respuesta correcta**. Lo que se evalúa es que el diagrama sea fiel al relato y que la notación esté bien usada.`,
    },
    {
      id: 'eana', titulo: 'El proceso de EANA resuelto',
      texto: r`El relato del final (ejercicio 5):

1. **Inicio**: el usuario envía una solicitud con el lugar, la fecha, los horarios y los detalles de la operación.
2. **Recepción y revisión**: el área de evaluación verifica la documentación (declaraciones juradas, certificados).
3. **Aprobación o rechazo**: el área responsable analiza los requisitos de seguridad; si se cumplen, aprueba; si no, rechaza indicando qué corregir.
4. **Coordinación operativa** con el personal operativo.
5. **Finalización**: se comunica la decisión.

La resolución de la guía (cuatro carriles: Solicitante, Área de evaluación, Área responsable, Personal operativo):

~~~
Solicitante   (○)→[Enviar solicitud]─────────────────┐            ┌─[Corregir y reenviar]◄┐
                      ┆ Solicitud                    ▼            │                       │
Evaluación                        [Recibir y revisar documentación]→<¿Completa y correcta?>─No
                                                                  │Sí
Responsable                       [Analizar requisitos]→<¿Cumple?>─No→[Rechazar e indicar qué corregir]─┐
                                                          │Sí                                          ▼
Operativo                         [Coordinar y autorizar la operación]──────────────────────────→<X>→[Comunicar la decisión]→(◉)
~~~

Decisiones de modelado que conviene justificar en el examen: el **bucle** de documentación incompleta (el relato dice que se verifica, así que lo que falta se pide de nuevo), y que las dos ramas se **unen** con un XOR antes de comunicar la decisión, porque en los dos casos se comunica.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Final del 21/03/2025, ejercicio 5', lab: 'arma-el-proceso',
      enunciado: r`Armá el proceso de afectación del espacio aéreo de EANA en BPMN.`,
      pasos: [
        r`Carriles: Solicitante, Área de evaluación, Área responsable, Personal operativo.`,
        r`Inicio en Solicitante → *Enviar solicitud* (con el objeto de datos *Solicitud*).`,
        r`*Recibir y revisar documentación* → XOR *¿Completa y correcta?*; *No* → *Corregir y reenviar* (Solicitante) → vuelve a revisar.`,
        r`*Sí* → *Analizar requisitos de seguridad* → XOR *¿Cumple?*; *Sí* → *Coordinar y autorizar la operación* (Personal operativo); *No* → *Rechazar e indicar qué corregir*.`,
        r`Las dos ramas se unen en un XOR → *Comunicar la decisión* → fin.`,
      ],
      respuesta: r`Es el proceso del simulador; en el laboratorio "Armá el proceso" lo construís vos y te marca los errores.`,
    },
    {
      id: 'e2', fuente: 'TP 1 de 2024', lab: 'simulador-bpmn',
      enunciado: r`Modelá el cobro en caja de Fresco Market: el cajero registra los productos; si el cliente paga en efectivo se aplica un 10 % de descuento y se cobra; si paga con tarjeta, se pasa por el POS y el emisor la autoriza o la rechaza. Si la rechaza, el cliente puede pagar en efectivo o irse sin comprar.`,
      pasos: [
        r`Carriles: Cliente, Cajero, Emisor (o el emisor como otro pool, con mensajes).`,
        r`Inicio → *Registrar productos* → XOR *¿Forma de pago?*.`,
        r`*Efectivo* → *Aplicar 10 % de descuento* → *Cobrar en efectivo* → *Entregar ticket*.`,
        r`*Tarjeta* → *Pasar por el POS* → *Autorizar pago* (Emisor) → XOR *¿Autorizada?*; *Sí* → *Entregar tickets*; *No* → XOR *¿Paga en efectivo?*; *Sí* vuelve a la rama de efectivo; *No* → fin "Compra cancelada".`,
      ],
      respuesta: r`Dos eventos de fin: compra realizada y compra cancelada.`,
    },
    {
      id: 'e3', fuente: 'White y Miers, cap. 5',
      enunciado: r`Corregí este fragmento: un rombo sin texto con dos salidas sin rótulo, que lleva a "Aprobación" y a "Rechazo".`,
      pasos: [r`El rombo lleva la pregunta: *¿Cumple los requisitos?*`, r`Las salidas se rotulan *Sí* y *No*.`, r`Las tareas se nombran con verbo + objeto: *Aprobar solicitud*, *Rechazar solicitud*.`],
    },
    {
      id: 'e4', fuente: 'White y Miers, cap. 5',
      enunciado: r`"Cuando llega un pedido, Ventas verifica el stock. Mientras Depósito prepara el pedido, Administración emite la factura. Cuando ambos terminan, Logística despacha." Indicá los gateways.`,
      pasos: [r`"Mientras" indica paralelismo: un **AND** que divide después de *Verificar stock*.`, r`"Cuando ambos terminan": un **AND** que une antes de *Despachar pedido*.`],
    },
    {
      id: 'e5', fuente: 'Hammer y Champy + BPMN', lab: 'reingenieria',
      enunciado: r`Dibujá en BPMN el proceso de IBM Credit **antes** de la reingeniería. ¿Qué se ve en el diagrama que explica la demora?`,
      pasos: [
        r`Seis carriles (vendedor, oficina de anotación, crédito, prácticas comerciales, fijación de precios, oficina de cotización), una tarea en cada uno.`,
        r`El token **cruza de carril** en cada paso: cada cruce es un traspaso con espera en una bandeja.`,
        r`El diagrama "después" tiene casi todo en un solo carril (el estructurador): menos cruces, menos esperas.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm20-q1', p: r`¿Cómo se nombra bien una tarea?`, opciones: ['Con un sustantivo: "Factura"', 'Con verbo + objeto: "Emitir factura"', 'Con el nombre del área responsable y del puesto que la ejecuta', 'Con un número'], ok: 1, por: r`El verbo dice qué se hace.` },
    { id: 'm20-q2', p: r`"Si cumple, se aprueba; si no, se rechaza" se modela con…`, opciones: ['un gateway paralelo', 'un gateway exclusivo', 'dos eventos de inicio', 'un subproceso'], ok: 1, por: r`Con la pregunta en el rombo y las salidas rotuladas.` },
    { id: 'm20-q3', p: r`"Mientras tanto" en un relato suele indicar…`, opciones: ['un XOR', 'un AND', 'un evento de fin', 'un pool'], ok: 1, por: r`Trabajo en paralelo.` },
    { id: 'm20-q4', p: r`Una tarea va en el carril de…`, opciones: ['quien la pide', 'quien la hace', 'el gerente', 'el cliente siempre'], ok: 1, por: r`El carril es el responsable de hacerla.` },
    { id: 'm20-q5', p: r`En el proceso de EANA, ¿qué pasa si la documentación está incompleta?`, opciones: ['Termina el proceso', 'El solicitante corrige y reenvía, y se vuelve a revisar', 'Se aprueba igual', 'Se pasa igual al personal operativo para que coordine la operación'], ok: 1, por: r`Es un bucle de corrección.` },
    { id: 'm20-q6', p: r`Un paralelo que se abrió con AND se cierra con…`, opciones: ['un XOR', 'un AND', 'un evento intermedio', 'nada'], ok: 1, por: r`El AND que une espera a todos los tokens.` },
  ],
};
