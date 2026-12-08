const r = String.raw;

export default {
  intro: r`De la definición de sistema salen once conceptos que valen para todos los sistemas. El TP 1 pide describir **diez** de ellos aplicados al caso (totalidad, homeostasis, entropía, sinergia, recursividad, teleología, finalidad, equifinalidad, isomorfismo y morfogénesis). Este módulo los define con los ejemplos del cuadernillo y suma el comportamiento de los sistemas.`,
  teoria: [
    {
      id: 'conceptos', titulo: 'Los conceptos derivados',
      texto: r`| Concepto | Qué dice | Ejemplo |
|---|---|---|
| **Totalidad** (globalismo) | Hay causa y efecto entre las partes: un cambio en una provoca cambios en las demás | Si se rompe el POS, se alarga la fila y se demora la reposición |
| **Homeostasis** | Equilibrio dinámico: el sistema se adapta para mantener su equilibrio interno ante los cambios del entorno | La termorregulación de los animales de sangre caliente |
| **Entropía** | Tendencia al desgaste y la desintegración con el tiempo; el sistema se acerca a un comportamiento caótico. La **información** la reduce | Una empresa que no se actualiza va perdiendo clientes y orden |
| **Sinergia** | El todo produce más que la suma de las partes ("2 + 2 = 5") | Un grupo de trabajo que resuelve lo que ninguno resolvería solo |
| **Recursividad** | Un sistema está compuesto por partes que a su vez son sistemas | Célula → hombre → grupo → empresa |
| **Orden jerárquico** | Los sistemas se ordenan en niveles, de los más simples a los más complejos | Los niveles de Boulding |
| **Teleología** | Comportamiento dirigido hacia un estado final o propósito, definible científicamente | Un misil que corrige su rumbo hacia el blanco |
| **Finalidad o propósito** | Todo proceso está orientado a objetivos: sin metas no hay sistema | La empresa busca rentabilidad |
| **Equifinalidad** | Se llega al mismo estado final desde condiciones iniciales y caminos distintos | Dos alumnos aprueban con métodos de estudio diferentes |
| **Isomorfismo** | Igual forma: semejanzas y correspondencias entre sistemas; modelos parecidos al original | El respirador que cumple la función de los pulmones |
| **Morfogénesis** | Capacidad de cambiar la estructura por un proceso cibernético (comparar lo obtenido con lo deseado y corregir). Es de los sistemas sociales | Una empresa que se reestructura tras perder mercado |`,
    },
    {
      id: 'entropia', titulo: 'Entropía, información y homeostasis',
      texto: r`La **entropía** viene de la termodinámica: todo sistema tiende al desorden. A medida que se desgasta, se descompone en sistemas más simples y deja de cumplir su función.

La forma de combatirla es con **información** (la *neguentropía*): Miller dice que los sistemas se organizan por la información, así que más información significa más orden. Por eso los sistemas abiertos pueden mantenerse vivos: importan energía e información del entorno.

La **homeostasis** es la respuesta del sistema a los cambios del entorno: los suple, los bloquea o los absorbe para seguir en equilibrio. Levaggi agrega que un sistema alcanza un **estado firme** cuando tiene *constancia de dirección* (sigue produciendo los mismos resultados aunque cambien los caminos) y *progreso* dentro de límites tolerables.

> No confundir: la homeostasis **mantiene** la estructura; la morfogénesis la **cambia** para adaptarse.`,
    },
    {
      id: 'comportamiento', titulo: 'El comportamiento de los sistemas',
      texto: r`Lo que llamamos comportamiento es el conjunto de **efectos que el sistema produce en su contexto**, vistos por un observador. Se mide por su grado de predictibilidad (relación causa-efecto):

- **Determinístico**: se puede calcular lo que va a pasar. Si se corta la luz, el lavarropas se detiene.
- **Probabilístico**: se conoce el valor medio o probable. Una aerolínea usa el pronóstico del tiempo para prever consumo de combustible.
- **Autoadaptativo**: el sistema se mantiene en equilibrio cuando cambia un factor externo; puede cambiar su estructura, sus procedimientos y hasta imponerse otro objetivo (lo estudia la cibernética).

Los cambios pueden darse **en los elementos o su orden** (pueden no cambiar nada o cambiar todo, según si afectan la finalidad), **en el contexto** o **en la finalidad** (el sistema ya no cumple el objetivo para el que se creó).`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'TP 1 de 2024',
      enunciado: r`En Fresco Market, explicá **totalidad** con un ejemplo del caso.`,
      pasos: [r`Totalidad: un cambio en una parte modifica a las demás.`, r`Si la reposición no coloca bien las etiquetas de precio, el cajero tiene que ingresar precios a mano: la caja se demora, crece la fila y baja la satisfacción del cliente, que es misión de atención al cliente.`],
    },
    {
      id: 'e2', fuente: 'TP 1 de 2024',
      enunciado: r`En Fresco Market, ¿dónde ves **homeostasis** y dónde **entropía**?`,
      pasos: [
        r`Homeostasis: ante una promoción que vacía las góndolas, la reposición trae mercadería del depósito y el súper vuelve al equilibrio; ante una suba de clientes se abren más cajas.`,
        r`Entropía: si no se controlan los vencimientos (los productos viejos adelante), la mercadería se echa a perder y el orden se pierde. El control de cierre de caja y de exhibición que hace el gerenciamiento es información que la frena.`,
      ],
    },
    {
      id: 'e3', fuente: 'Cuadernillo U1',
      enunciado: r`¿Qué concepto ilustra cada caso? (a) Pagar con tarjeta o con efectivo, y en los dos casos el cliente se va con su compra. (b) El súper es parte de una cadena, que es parte del mercado minorista. (c) Cinco repositores coordinados reponen más que cinco repositores sueltos.`,
      pasos: [r`(a) Mismo estado final por caminos distintos: **equifinalidad**.`, r`(b) Sistemas dentro de sistemas: **recursividad** (y orden jerárquico).`, r`(c) El todo es más que la suma: **sinergia**.`],
    },
    {
      id: 'e4', fuente: 'Cuadernillo U1',
      enunciado: r`Un videoclub de barrio empieza a perder clientes con la llegada del streaming. Primero baja precios (y sigue igual); después cierra y reabre como café con juegos de mesa. ¿Qué conceptos aparecen?`,
      pasos: [
        r`Bajar precios para sostener el mismo negocio es un intento **homeostático**: mantener el equilibrio con la misma estructura.`,
        r`Perder clientes sin adaptarse es **entropía**.`,
        r`Cambiar de estructura y de objetivo, comparando lo que obtenía con lo que quería, es **morfogénesis** (un cambio en la finalidad).`,
      ],
    },
    {
      id: 'e5', fuente: 'Cuadernillo U1',
      enunciado: r`Diferenciá **teleología** de **finalidad**.`,
      pasos: [
        r`La **finalidad** es que todo sistema tiene objetivos: sin metas no hay sistema.`,
        r`La **teleología** es el *comportamiento* dirigido hacia ese estado final, con condiciones y mecanismos que se pueden describir científicamente (por ejemplo, la corrección de rumbo).`,
      ],
    },
  ],
  preguntas: [
    { id: 'm05-q1', p: r`"El todo es más que la suma de las partes" describe la…`, opciones: ['entropía', 'sinergia', 'homeostasis', 'equifinalidad'], ok: 1, por: r`En estrategia se resume como 2 + 2 = 5.` },
    { id: 'm05-q2', p: r`La tendencia al desgaste y al desorden de un sistema es la…`, opciones: ['morfogénesis', 'recursividad', 'entropía', 'teleología'], ok: 2, por: r`La información la reduce.` },
    { id: 'm05-q3', p: r`Llegar al mismo resultado por caminos distintos es…`, opciones: ['equifinalidad', 'isomorfismo', 'totalidad', 'homeostasis'], ok: 0, por: r`Desde condiciones iniciales y caminos diferentes.` },
    { id: 'm05-q4', p: r`El respirador artificial que cumple la función de los pulmones es un ejemplo de…`, opciones: ['sinergia', 'entropía', 'isomorfismo', 'recursividad'], ok: 2, por: r`Igual forma: un modelo con correspondencias con el original.` },
    { id: 'm05-q5', p: r`¿Qué concepto, según el cuadernillo, es solo de los sistemas sociales?`, opciones: ['Homeostasis', 'Morfogénesis', 'Entropía', 'Totalidad'], ok: 1, por: r`Sus miembros comparan resultados deseados y obtenidos y cambian la estructura.` },
    { id: 'm05-q6', p: r`¿Qué reduce la entropía de un sistema?`, opciones: ['La información', 'El aislamiento', 'El paso del tiempo', 'Cerrar el sistema'], ok: 0, por: r`La información es la base del orden y la organización.` },
    { id: 'm05-q7', p: r`Célula, hombre, grupo y empresa, cada uno compuesto por el anterior, ilustran la…`, opciones: ['recursividad', 'teleología', 'equifinalidad', 'homeostasis'], ok: 0, por: r`Cada parte es a su vez un sistema.` },
    { id: 'm05-q8', p: r`Un sistema que cambia por sí mismo su estructura ante un cambio externo tiene comportamiento…`, opciones: ['determinístico', 'probabilístico', 'autoadaptativo', 'lineal'], ok: 2, por: r`Lo estudia la cibernética.` },
  ],
};
