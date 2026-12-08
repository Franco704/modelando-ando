const r = String.raw;

export default {
  intro: r`Todo lo que estudia la materia (una verdulería, la UTN, el proceso de cobro de un súper, el SIPROSA) se mira como un **sistema**. Este módulo arma el vocabulario de base: de dónde sale la Teoría General de los Sistemas, cómo la define la cátedra, qué agrega Miller y por qué el *enfoque sistémico* mira el todo antes que las partes.`,
  teoria: [
    {
      id: 'antecedentes', titulo: 'De dónde sale la TGS',
      texto: r`La **Teoría General de los Sistemas** (TGS) nace de los trabajos del biólogo **Ludwig von Bertalanffy** (1901-1972), publicados entre 1950 y 1968. Buscaba una "teoría de teorías": principios y modelos generales que valgan para la física, la biología, la psicología, la sociología o la administración por igual.

La idea es que en campos muy distintos aparecen modelos con la misma forma (**isomorfismo**). Si un principio se descubre en una ciencia, no hay que redescubrirlo en otra: ya no hay compartimientos estancos.

> La cátedra la resume así: la TGS es un modelo entre la generalización de la matemática pura y las teorías que explican el comportamiento social. Por eso **permite el trabajo interdisciplinario**, que se concreta en un equipo multidisciplinario donde cada especialista aporta su disciplina a un mismo problema.

### Las premisas de la TGS

1. Los sistemas existen dentro de otros sistemas.
2. Los sistemas son abiertos.
3. Las funciones de un sistema dependen de su estructura (sus interrelaciones).`,
    },
    {
      id: 'definicion', titulo: 'La definición de sistema',
      texto: r`La definición que se pide en la materia:

> **Sistema** es un conjunto de elementos interrelacionados entre sí en función de un objetivo en común.

Lo importante de esa frase:

- **Conjunto de elementos** que se relacionan entre sí y con el entorno.
- Una **estructura** que surge de esas relaciones.
- Cierto **orden y jerarquía**.
- Cumplen una **función** e intentan alcanzar **objetivos**: sin meta no hay sistema.

Cada sistema contiene **subsistemas** (sistemas que son parte de él) y a la vez es parte de un **suprasistema**. Ejemplos del cuadernillo: el cuerpo humano, una motocicleta, una fábrica, la facturación diaria hecha con una PC, la familia, la UTN, el SIPROSA, una verdulería, un supermercado, un lavarropas.

### Los componentes

| Componente | Qué es |
|---|---|
| Objetivo | La finalidad del sistema |
| Elementos | Las partes; se agrupan en familias o subsistemas |
| Frontera | El límite que lo separa del mundo exterior |
| Entorno | Todo lo que lo rodea |
| Variables externas | Influyen desde afuera |
| Variables internas | Magnitudes propias del sistema |
| Flujos | Información, energía o materiales que circulan |
| Depósitos | Donde se acumulan elementos, energía, información o materiales |`,
    },
    {
      id: 'miller', titulo: 'El aporte de Miller',
      texto: r`James G. Miller (*Living Systems*, 1978) define el sistema a partir de cinco conceptos: **espacio, tiempo, materia, energía e información**. Los sistemas vivos están en el espacio, duran en el tiempo, están hechos de materia y energía y **se organizan por la información**.

La versión de Miller que circula en los resúmenes: un sistema es un conjunto de elementos interrelacionados que forman un todo organizado, que **interactúa con su entorno** por medio de entradas y salidas y que tiene **subsistemas internos con funciones especializadas**.

Para Miller la información se mide en **bits**: el logaritmo en base 2 de la cantidad de mensajes posibles. Elegir entre 4 alternativas iguales lleva ~log₂ 4 = 2~ bits; entre 8, 3 bits. Esto conecta con la entropía (módulo 5): más información, más orden.`,
    },
    {
      id: 'enfoques', titulo: 'Enfoques: analítico y sistémico',
      texto: r`La ciencia clásica es **analítica**: divide el objeto en partes, las estudia por separado y lo vuelve a armar. Funciona cuando las partes no interactúan y el comportamiento es lineal.

El **enfoque sistémico** es una forma de pensar que pone el acento en el **sistema total** en lugar de sus componentes: "el todo es más que la suma de las partes". Mira las interrelaciones, con otros sistemas y con el contexto.

El cuadernillo distingue además:

- **Integrador**: una acción sobre una parte modifica al sistema entero; se estudia la visión integral, las interrelaciones con otros sistemas y con el contexto, y las consecuencias previstas e imprevistas.
- **Fragmentador**: parte el problema para preguntar cuál es el sistema final a estudiar.
- **Operacional**: en los sistemas administrativos analiza las **operaciones típicas**, las que se repiten muchas veces por día, semana o mes y se rigen por manuales de procedimiento (las atípicas se resuelven según las pautas de los responsables).`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Cuadernillo U1',
      enunciado: r`Mostrá que una **verdulería** cumple la definición de sistema de la cátedra.`,
      pasos: [
        r`**Elementos**: el verdulero, los cajones de mercadería, la balanza, la caja, el local.`,
        r`**Interrelaciones**: el verdulero pesa en la balanza lo que el cliente elige, cobra en la caja y repone desde los cajones.`,
        r`**Objetivo común**: vender frutas y verduras con ganancia.`,
      ],
      respuesta: r`Es un conjunto de elementos interrelacionados en función de un objetivo común: es un sistema.`,
    },
    {
      id: 'e2', fuente: 'Cuadernillo U1',
      enunciado: r`Para el sistema **UTN Facultad Regional Tucumán**, nombrá un subsistema y un suprasistema.`,
      pasos: [
        r`Un **subsistema** es un sistema que forma parte del que analizamos: el Departamento de Sistemas de Información, o la biblioteca.`,
        r`Un **suprasistema** contiene al sistema: la Universidad Tecnológica Nacional (todas las regionales), o el sistema universitario argentino.`,
      ],
      respuesta: r`Subsistema: el Departamento de Sistemas. Suprasistema: la UTN. Es la primera premisa: los sistemas existen dentro de otros sistemas.`,
    },
    {
      id: 'e3', fuente: 'Miller',
      enunciado: r`Un semáforo puede mostrar rojo, amarillo, verde o apagado. ¿Cuánta información (en bits, según Miller) da saber cuál está encendido, si las cuatro son igual de probables?`,
      pasos: [r`La información es el logaritmo en base 2 de la cantidad de alternativas: ~log₂ 4~.`, r`~2² = 4~, así que ~log₂ 4 = 2~.`],
      respuesta: r`2 bits.`,
    },
    {
      id: 'e4', fuente: 'Cuadernillo U1',
      enunciado: r`Un gerente quiere bajar las demoras en las cajas de un súper y solo contrata cajeros, sin mirar la reposición ni el sistema de cobro. ¿Qué enfoque está usando y qué le diría el enfoque sistémico?`,
      pasos: [
        r`Está mirando **una parte** aislada (las cajas): es un enfoque analítico.`,
        r`El enfoque sistémico pregunta cómo se relacionan las cajas con el resto: si el POS demora en autorizar, si faltan precios en las góndolas (la reposición) y el cajero tiene que consultar, si los clientes se concentran a una hora.`,
      ],
      respuesta: r`Analítico. El sistémico busca la causa en las interrelaciones: un cambio en una parte repercute en las demás.`,
    },
    {
      id: 'e5', fuente: 'Cuadernillo U1',
      enunciado: r`¿Por qué se dice que la TGS **permite el trabajo interdisciplinario**? Dalo con un ejemplo de la carrera.`,
      pasos: [
        r`La TGS ofrece conceptos (entrada, proceso, salida, retroalimentación, frontera) que valen para cualquier ciencia.`,
        r`Ejemplo: para informatizar un hospital trabajan un ingeniero en sistemas, médicos, administrativos y un abogado (protección de datos). Todos pueden describir el hospital con el mismo lenguaje de sistemas.`,
      ],
      respuesta: r`Porque da un lenguaje común: cada disciplina aporta su mirada sobre un mismo sistema.`,
    },
  ],
  preguntas: [
    { id: 'm01-q1', p: r`¿Quién es el autor de la Teoría General de los Sistemas?`, opciones: ['Henri Fayol', 'Ludwig von Bertalanffy', 'Michael Porter', 'Kenneth Laudon'], ok: 1, por: r`Biólogo alemán; publicó los trabajos de la TGS entre 1950 y 1968.` },
    { id: 'm01-q2', p: r`¿Cuál es la definición de sistema que usa la cátedra?`, opciones: ['Un conjunto de elementos interrelacionados entre sí en función de un objetivo en común', 'Un conjunto de máquinas y equipos que funcionan de manera coordinada para producir', 'Un programa de computadora', 'Un grupo de personas que trabaja junto'], ok: 0, por: r`Elementos, interrelaciones y objetivo: las tres palabras clave.` },
    { id: 'm01-q3', p: r`¿Cuál NO es una premisa de la TGS?`, opciones: ['Los sistemas existen dentro de otros sistemas', 'Los sistemas son abiertos', 'Las funciones dependen de la estructura', 'Nada'], ok: 3, por: r`Es al revés: la segunda premisa dice que los sistemas son abiertos.` },
    { id: 'm01-q4', p: r`Según Miller, los sistemas vivos se organizan por…`, opciones: ['la energía', 'la información', 'el tiempo', 'la materia'], ok: 1, por: r`Están hechos de materia y energía, **organizados por la información**.` },
    { id: 'm01-q5', p: r`El enfoque que mira el sistema total en lugar de sus partes aisladas es el…`, opciones: ['analítico', 'operacional', 'sistémico', 'mecanicista'], ok: 2, por: r`"El todo es más que la suma de las partes".` },
    { id: 'm01-q6', p: r`El enfoque operacional analiza, en los sistemas administrativos…`, opciones: ['las operaciones atípicas', 'las operaciones típicas, que se repiten con frecuencia', 'solo la gerencia', 'los sistemas cerrados'], ok: 1, por: r`Las típicas se rigen por manuales de procedimiento.` },
    { id: 'm01-q7', p: r`Un sistema que forma parte de otro sistema mayor se llama…`, opciones: ['suprasistema', 'entorno', 'subsistema', 'depósito'], ok: 2, por: r`El que lo contiene es el suprasistema.` },
  ],
};
