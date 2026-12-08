const r = String.raw;

export default {
  intro: r`El nombre de la materia termina en "procesos de negocio". Este módulo define qué es un **proceso** y presenta la **reingeniería** de Hammer y Champy (páginas 33 a 52) con sus dos casos clásicos: **IBM Credit** y las **cuentas por pagar de Ford**. En el laboratorio podés recorrer IBM Credit antes y después del rediseño.`,
  teoria: [
    {
      id: 'proceso', titulo: 'Qué es un proceso de negocio',
      texto: r`> **Proceso**: conjunto de actividades que recibe uno o más insumos y crea un producto de valor para el cliente (Hammer y Champy).

Lo importante de esa definición:

- Mira el trabajo **de punta a punta**, cruzando departamentos: el cliente no ve áreas, ve un pedido que llega (o no llega).
- El resultado tiene que tener **valor para el cliente**. Las tareas sueltas (anotar, verificar, firmar) no tienen valor por sí solas.

Las empresas tradicionales se organizan por **tareas** y **departamentos**, siguiendo la división del trabajo de Adam Smith. Eso fragmenta los procesos: cada uno hace bien su parte, nadie es dueño del resultado y el trabajo pasa de mano en mano con demoras y errores.

Ejemplos: el *desarrollo de productos* (de la idea al prototipo), el *proceso de pedidos* (del pedido al cobro), el *abastecimiento* (de la necesidad al pago al proveedor).`,
    },
    {
      id: 'reingenieria', titulo: 'La definición de reingeniería',
      texto: r`> **Reingeniería** es la revisión **fundamental** y el rediseño **radical** de **procesos** para alcanzar mejoras **espectaculares** en medidas críticas y contemporáneas de rendimiento, tales como costos, calidad, servicio y rapidez.

Las cuatro palabras clave:

| Palabra | Qué significa |
|---|---|
| **Fundamental** | Preguntarse *por qué* se hace lo que se hace y *por qué* de esa forma. Primero qué debe hacerse, después cómo |
| **Radical** | Ir a la raíz: descartar las estructuras y procedimientos existentes e inventar maneras nuevas. No es mejorar ni modificar |
| **Espectacular** | Saltos gigantescos de rendimiento, no mejoras marginales del 10 % |
| **Procesos** | La palabra más importante y la que más cuesta: pensar en procesos, no en tareas, puestos, personas o estructuras |

Tres clases de empresas hacen reingeniería:

1. Las que están **en graves dificultades** (costos muy superiores a la competencia, servicio pésimo). *Ford*.
2. Las que **todavía no** están en dificultades, pero la gerencia ve venir problemas. *Aetna*.
3. Las que están **en óptimas condiciones** y quieren alejarse más de la competencia. *Hallmark, Wal-Mart*.`,
    },
    {
      id: 'casos', titulo: 'IBM Credit y Ford',
      texto: r`### IBM Credit

Financiaba las computadoras que vendía IBM. Antes, una solicitud pasaba por **5 pasos en oficinas distintas**: anotar el pedido, verificar el crédito, adaptar el contrato (prácticas comerciales), fijar la tasa de interés y armar la carta de cotización. Tardaba **6 días en promedio** (a veces 2 semanas), aunque el trabajo real era de **90 minutos**: el resto era tiempo de espera entre oficinas.

> Duplicar la productividad de cada empleado habría ahorrado solo 45 minutos: el problema no eran las tareas sino el **proceso**.

Después: un **estructurador de negocios** (generalista) atiende la solicitud de punta a punta, con un sistema que le da las herramientas de los especialistas; los casos difíciles van a un pequeño grupo de especialistas. El ciclo bajó de **7 días a 4 horas** y el volumen de operaciones se multiplicó **por 100** con menos personal.

### Ford: cuentas por pagar

Ford tenía **500 personas** en cuentas por pagar en América del Norte; **Mazda**, apenas **5**. El empleado tenía que conciliar **tres documentos** (orden de compra, recibo de mercadería y factura del proveedor) y gastaba casi todo su tiempo en las discrepancias.

Ford no rediseñó "cuentas por pagar" sino el proceso de **abastecimiento**: la orden de compra va a una base de datos; cuando llega la mercadería, el que la recibe verifica en la terminal que coincida con una orden y, si coincide, la acepta y el pago sale solo. **Sin factura**. Pasó de 500 a 125 personas (75 % menos).`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Hammer y Champy, cap. 2', lab: 'reingenieria',
      enunciado: r`En IBM Credit, una solicitud tardaba 6 días y tenía 90 minutos de trabajo real. ¿Qué porcentaje del tiempo era espera? (Tomá jornadas de 8 horas.)`,
      pasos: [r`6 días × 8 h = 48 h = 2.880 minutos.`, r`Espera = ~2.880 − 90 = 2.790~ minutos.`, r`~2.790 / 2.880 ≈ 0,969~.`],
      respuesta: r`Casi el 97 % del tiempo la solicitud estaba esperando en una bandeja.`,
    },
    {
      id: 'e2', fuente: 'Hammer y Champy, cap. 2',
      enunciado: r`¿Por qué duplicar la productividad de cada empleado de IBM Credit no resolvía el problema?`,
      pasos: [r`Si cada tarea tardara la mitad, se ahorrarían 45 de los 90 minutos de trabajo.`, r`Pero la solicitud seguiría esperando días entre las 5 oficinas: el tiempo se iba en los traspasos.`],
      respuesta: r`Porque el problema estaba en el proceso (los traspasos), no en las tareas.`,
    },
    {
      id: 'e3', fuente: 'Hammer y Champy, cap. 2',
      enunciado: r`¿Qué proceso rediseñó Ford y por qué no alcanzaba con automatizar cuentas por pagar?`,
      pasos: [
        r`Automatizar la conciliación de los 3 documentos habría bajado algo el personal, pero seguiría existiendo la factura y las discrepancias.`,
        r`Ford rediseñó el **abastecimiento** completo: la verificación pasa a la recepción y se paga contra la mercadería recibida, sin factura.`,
      ],
      respuesta: r`El abastecimiento. Reingeniería es cambiar el proceso, no acelerar la tarea.`,
    },
    {
      id: 'e4', fuente: 'Hammer y Champy, cap. 2',
      enunciado: r`Para cada caso, decí si es reingeniería: (a) comprar computadoras más rápidas a los cajeros, (b) que el cliente se cobre solo con autocaja y el stock se descuente al instante, (c) un 5 % menos de tiempo de atención con un nuevo instructivo.`,
      pasos: [r`(a) Automatiza la tarea existente: **no**.`, r`(b) Cambia de raíz el proceso de cobro: **sí** (radical, procesos).`, r`(c) Mejora marginal: **no** (no es espectacular).`],
    },
    {
      id: 'e5', fuente: 'Hammer y Champy, cap. 2',
      enunciado: r`¿En qué clase de empresa que hace reingeniería ubicarías a cada una? (a) Una cadena que lidera el mercado y quiere ampliar la ventaja, (b) un banco que pierde clientes y plata cada mes, (c) una aseguradora rentable que ve venir a las fintech.`,
      pasos: [r`(a) **En óptimas condiciones** (como Wal-Mart).`, r`(b) **En graves dificultades** (como Ford).`, r`(c) **Problemas a la vista** (como Aetna).`],
    },
  ],
  preguntas: [
    { id: 'm18-q1', p: r`¿Cuál es la palabra más importante de la definición de reingeniería según los autores?`, opciones: ['Fundamental', 'Radical', 'Espectacular', 'Procesos'], ok: 3, por: r`Y la que más les cuesta a los gerentes.` },
    { id: 'm18-q2', p: r`En IBM Credit, el trabajo real sobre una solicitud era de…`, opciones: ['90 minutos', '6 días', '4 horas', '2 semanas'], ok: 0, por: r`El resto era espera.` },
    { id: 'm18-q3', p: r`Después de la reingeniería, IBM Credit procesaba una solicitud en…`, opciones: ['4 horas', '45 minutos', '3 días', '1 semana'], ok: 0, por: r`Con un estructurador de negocios generalista.` },
    { id: 'm18-q4', p: r`¿Cuántas personas tenía Mazda en cuentas por pagar?`, opciones: ['5', '50', '125', '500'], ok: 0, por: r`Ford tenía 500.` },
    { id: 'm18-q5', p: r`"Radical" en la definición significa…`, opciones: ['mejorar un poco', 'ir a la raíz y reinventar', 'automatizar', 'despedir gente'], ok: 1, por: r`Descartar lo existente, no modificarlo.` },
    { id: 'm18-q6', p: r`Un proceso, según Hammer y Champy, crea…`, opciones: ['un producto de valor para el cliente', 'una tarea', 'un departamento', 'un organigrama con todas las áreas que intervienen en el trabajo'], ok: 0, por: r`A partir de uno o más insumos.` },
    { id: 'm18-q7', p: r`¿Qué documento eliminó Ford?`, opciones: ['La orden de compra', 'El recibo', 'La factura', 'El cheque'], ok: 2, por: r`Paga contra la mercadería recibida.` },
  ],
};
