const r = String.raw;

export default {
  intro: r`Para describir cualquier sistema la TGS usa siempre los mismos **parámetros**: entradas, salidas, función proceso, retroalimentación y entorno, todos recortados por una **frontera** que fija el analista. Con ellos se dibuja el **diagrama de bloques**, que aparece en el TP 1 y en el final.`,
  teoria: [
    {
      id: 'parametros', titulo: 'Los cinco parámetros',
      texto: r`| Parámetro | Qué es | Lavarropas (ejemplo del cuadernillo) |
|---|---|---|
| **Entradas** | Los recursos que el sistema necesita para operar: energía, materia e información (la "fuerza de arranque") | Ropa sucia, corriente eléctrica, agua, jabón, suavizante |
| **Salidas** | Los resultados, ligados al objetivo. Concretas (un servicio prestado) o abstractas (una idea, una teoría) | Ropa limpia, agua usada, gasto de energía |
| **Función proceso** | La transformación de entradas en salidas: los subsistemas y sus actos específicos (misión, actividades, tareas) | Tambor, motor, poleas y bandas organizados para lavar |
| **Retroalimentación** | Información sobre el desempeño que se compara con una meta para detectar desvíos y corregirlos | El reloj que corta el lavado y el control eléctrico del motor |
| **Entorno o contexto** | Lo que está fuera del sistema y lo influye, pero no se controla | La red eléctrica, la presión del agua |

> Por lo general hay **más de una** entrada y más de una salida. En el examen se listan todas las que el enunciado permite identificar.`,
    },
    {
      id: 'retroalimentacion', titulo: 'La retroalimentación',
      texto: r`Es el mecanismo de **control**: se mide la salida, se compara con la meta y, si hay desvío, se informa para cambiar las entradas o el proceso.

El ejemplo de la fiebre: la meta es 36,7 °C; el termómetro marca 40 °C (control); 40 > 36,7, se informa al cerebro (información de corrección), que ordena tomar un remedio (nueva entrada); el proceso interno cambia y la temperatura vuelve a 36,7. Lo mismo vale para un ingenio, un motor o una empresa.

Los sistemas que se autorregulan así se llaman **servomecanismos** (termostatos, el regulador de un grupo electrógeno, el piloto automático de un buque). La retroalimentación también sirve para revisar si los objetivos, el entorno o las entradas se definieron bien.`,
    },
    {
      id: 'entorno', titulo: 'Entorno y frontera',
      texto: r`El **entorno** es todo lo que, estando fuera del control del sistema, determina cómo opera. El sistema no puede cambiarlo, pero lo influye con sus salidas. El cuadernillo distingue (con el ejemplo del kiosco de Pollo Cattaneo):

- **Microentorno**: influye en forma **directa**. El mayorista que le sube el precio de las golosinas al kiosco.
- **Macroentorno**: influye en forma **indirecta**. La suba de la nafta encarece la distribución del mayorista y termina en el precio del kiosco.

El **límite o frontera** es una línea **abstracta, dinámica y más imaginaria que física** que separa al sistema de su entorno y define qué le pertenece. La fija el **analista**, según el objetivo de análisis: responde a "¿dónde termina mi análisis?". Por eso un mismo sistema real puede tener fronteras distintas según para qué se lo estudie.`,
    },
    {
      id: 'bloques', titulo: 'El diagrama de bloques',
      texto: r`Es la representación gráfica de las funciones y relaciones de un sistema: muestra de forma abreviada la relación **causa y efecto** entre entradas y salidas.

Cómo se arma (así se corrige en el TP 1):

1. Un rectángulo grande es la **frontera** del sistema, con su nombre.
2. Adentro, un bloque por cada **subsistema** (proceso), unidos por flechas que muestran qué fluye de uno a otro.
3. Flechas que **entran** desde la izquierda: las entradas, cada una rotulada.
4. Flechas que **salen** hacia la derecha: las salidas.
5. Una flecha que vuelve de la salida al proceso: la **retroalimentación**.
6. Afuera de la frontera, los elementos del **entorno** que influyen.

~~~
            ENTORNO: clientes, proveedores, AFIP, emisoras de tarjetas
   ┌───────────────────────────────────────────────────────────┐
   │  SUPERMERCADO                                             │
   │   ┌───────────┐   ┌─────────────┐   ┌──────────────┐      │
 ─►│──►│Reposición │──►│ Atención al │──►│ Línea de     │─────►│─► productos vendidos
   │   │           │   │ cliente     │   │ cajas        │      │─► tickets
   │   └───────────┘   └─────────────┘   └──────────────┘      │
   │         ▲            Gerenciamiento (planifica y controla)│
   │         └──────────── retroalimentación ◄─────────────────│
   └───────────────────────────────────────────────────────────┘
~~~`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Cuadernillo U1', lab: 'diagrama-de-bloques',
      enunciado: r`Describí los parámetros de un **cajero automático** (el sistema es el cajero, el objetivo es entregar efectivo a los clientes del banco).`,
      pasos: [
        r`**Entradas**: la tarjeta y el PIN del cliente, el monto pedido, el efectivo que carga la transportadora, la energía eléctrica, la conexión con el banco.`,
        r`**Función proceso**: validar la tarjeta y el PIN, consultar el saldo al banco, contar y entregar los billetes, registrar la operación.`,
        r`**Salidas**: efectivo entregado, comprobante, débito registrado en la cuenta, mensajes de error.`,
        r`**Retroalimentación**: el aviso de saldo insuficiente o de bloqueo de tarjeta; el aviso de "sin efectivo" que dispara una nueva carga.`,
        r`**Entorno**: el banco central y sus normas, la red de cajeros, la transportadora de caudales, los clientes.`,
      ],
    },
    {
      id: 'e2', fuente: 'Cuadernillo U1', lab: 'retroalimentacion',
      enunciado: r`Un **termostato** de calefacción tiene la meta en 21 °C. La habitación está a 17 °C. Explicá el ciclo de retroalimentación.`,
      pasos: [
        r`Se **mide** la salida: 17 °C.`,
        r`Se **compara** con la meta: 17 < 21, hay un desvío de 4 °C.`,
        r`Se **informa** al proceso: el termostato enciende la caldera (cambia la entrada de energía).`,
        r`Cuando la medición llega a 21 °C, el desvío es cero y la caldera se apaga.`,
      ],
      respuesta: r`Es un servomecanismo: se autorregula comparando la salida con la meta. Es también un ejemplo de homeostasis.`,
    },
    {
      id: 'e3', fuente: 'Cuadernillo U1',
      enunciado: r`Para una **panadería de barrio**, clasificá como micro o macroentorno: (a) el molino que le vende la harina, (b) la inflación, (c) la panadería de enfrente, (d) una nueva ley de etiquetado de alimentos.`,
      pasos: [
        r`(a) El proveedor influye **directamente** en costos y abastecimiento: microentorno.`,
        r`(b) La inflación llega a través de precios y salarios, en forma indirecta: macroentorno.`,
        r`(c) El competidor directo le disputa los clientes: microentorno.`,
        r`(d) La ley afecta a todo el sector; llega por el sistema político-legal: macroentorno.`,
      ],
    },
    {
      id: 'e4', fuente: 'Cuadernillo U1',
      enunciado: r`Dos analistas estudian el mismo supermercado. Uno quiere mejorar la atención en cajas; el otro, la gestión de inventario. ¿Ponen la frontera en el mismo lugar?`,
      pasos: [
        r`La frontera depende del **objetivo de análisis**.`,
        r`Para las cajas, adentro quedan la línea de cajas, los POS y la atención al cliente; el depósito queda casi afuera.`,
        r`Para el inventario, adentro quedan la reposición, el depósito, las compras y el control de existencias; las cajas importan solo como la salida de mercadería.`,
      ],
      respuesta: r`No: la frontera es una decisión del analista y cambia con el objetivo. Por eso es "abstracta y dinámica".`,
    },
    {
      id: 'e5', fuente: 'Cuadernillo U1',
      enunciado: r`¿Las salidas de un **instituto de inglés** son concretas o abstractas? Dá una de cada tipo.`,
      pasos: [r`Concreta: un servicio prestado o un objetivo medido, como los alumnos con el certificado aprobado.`, r`Abstracta: una idea o principio, como el método de enseñanza que desarrolló el instituto.`],
    },
  ],
  preguntas: [
    { id: 'm02-q1', p: r`¿Cuál de estos NO es un parámetro de un sistema según la TGS?`, opciones: ['Entradas', 'Función proceso', 'Retroalimentación', 'Organigrama'], ok: 3, por: r`Los parámetros son entradas, salidas, función proceso, retroalimentación y entorno.` },
    { id: 'm02-q2', p: r`La frontera de un sistema la define…`, opciones: ['las normas legales y los reglamentos que regulan la actividad del sistema', 'el analista, según el objetivo de análisis', 'el sistema mismo', 'el entorno'], ok: 1, por: r`Es una línea abstracta y dinámica que fija quien analiza.` },
    { id: 'm02-q3', p: r`Un proveedor que sube los precios es, para un comercio, parte de su…`, opciones: ['microentorno', 'macroentorno', 'función proceso', 'retroalimentación'], ok: 0, por: r`Influye en forma directa.` },
    { id: 'm02-q4', p: r`La retroalimentación compara la salida con…`, opciones: ['la entrada', 'la meta u objetivo', 'el entorno', 'otro sistema'], ok: 1, por: r`Detecta el desvío respecto de la meta y lo informa para corregir.` },
    { id: 'm02-q5', p: r`En el lavarropas, el agua usada es…`, opciones: ['una entrada', 'parte de la función proceso', 'una salida', 'el entorno'], ok: 2, por: r`Junto con la ropa limpia y el gasto de energía.` },
    { id: 'm02-q6', p: r`Un servomecanismo es un sistema que…`, opciones: ['no tiene entradas ni salidas porque funciona en forma completamente aislada', 'se autorregula detectando la diferencia entre lo real y lo deseado', 'siempre es cerrado', 'no tiene frontera'], ok: 1, por: r`Termostatos, reguladores, pilotos automáticos.` },
    { id: 'm02-q7', p: r`El diagrama de bloques representa sobre todo…`, opciones: ['la jerarquía de cargos', 'la secuencia temporal de tareas', 'la relación causa-efecto entre entradas y salidas, con sus subsistemas', 'los costos'], ok: 2, por: r`Por eso es la herramienta del paso 4 de la metodología sistémica.` },
  ],
};
