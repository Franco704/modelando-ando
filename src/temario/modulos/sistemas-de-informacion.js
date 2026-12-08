const r = String.raw;

export default {
  intro: r`La Unidad 4 sigue a **Laudon y Laudon**. Un sistema de información (SI) no es solo la computadora: tiene una dimensión de organización, otra de administración y otra de tecnología. Este módulo arranca por la diferencia entre datos e información y por las características y el valor de un SI.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Datos, información y sistema de información',
      texto: r`- **Datos**: flujos de hechos en bruto, sin organizar. *Cada artículo que pasa por la caja de un súper.*
- **Información**: datos con forma significativa y útil para las personas. *Cuántas unidades de lavandina se vendieron por sucursal en la semana.*

> **Sistema de información**: conjunto de componentes interrelacionados que recolectan (o recuperan), procesan, almacenan y distribuyen información para apoyar la toma de decisiones y el control en una organización.

Tres actividades más una:

| Actividad | Qué hace |
|---|---|
| **Entrada** | Captura los datos en bruto, de adentro o del entorno |
| **Procesamiento** | Convierte la entrada en algo con significado |
| **Salida** | Transfiere la información a quienes la usan |
| **Retroalimentación** | Salida que vuelve a los miembros de la organización para evaluar o corregir la entrada |

Es un sistema en el sentido de la TGS: tiene entradas, proceso, salidas, retroalimentación y un entorno (clientes, proveedores, competidores, reguladores).`,
    },
    {
      id: 'dimensiones', titulo: 'Las tres dimensiones',
      texto: r`Laudon insiste en que un SI es una **solución organizacional y gerencial basada en tecnología** para un desafío del entorno.

| Dimensión | Incluye |
|---|---|
| **Organización** | Personas, estructura, procesos de negocio, políticas, cultura. Los SI se adaptan a la jerarquía y las áreas funcionales |
| **Administración** | Los gerentes perciben los desafíos, fijan la estrategia y asignan recursos; también crean productos nuevos |
| **Tecnología** | Hardware, software, administración de datos, redes y telecomunicaciones (la infraestructura de TI) |

> **Alfabetismo en sistemas de información** = conocer las tres dimensiones. Saber solo de computadoras es *alfabetismo computacional*.`,
    },
    {
      id: 'caracteristicas', titulo: 'Características, valor y calidad de la información',
      texto: r`Características que debe tener un SI según el material:

- **Flexible**: se adapta a cambios en la organización o el entorno.
- **Modular**: armado por módulos que se pueden cambiar sin rehacer todo.
- **Integrado**: los módulos comparten datos; no hay que cargar dos veces lo mismo.
- **Perfeccionable**: se puede mejorar con el uso.
- **Jerarquizado**: da a cada nivel la información que necesita.

La información **útil** es: relevante, exacta, completa, oportuna (a tiempo), confiable, verificable, accesible y económica (vale más de lo que cuesta).

### Valor y costo

| Costos de un SI | Beneficios |
|---|---|
| Equipo (hardware y software) | Tangibles: ahorro de personal, menos inventario, menos errores |
| Operación | Intangibles: mejores decisiones, mejor servicio al cliente, imagen |
| Personal (sueldos, capacitación) | |
| Instalaciones | |
| Conversión (migrar datos, el período de prueba) | |

Un SI se justifica cuando el **valor** de la información supera su **costo**.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Laudon cap. 1', lab: 'de-datos-a-informacion',
      enunciado: r`En Fresco Market, clasificá como dato o información: (a) "ticket 4521: yerba 1 kg, $3.200", (b) "la yerba representa el 4 % de las ventas del mes", (c) "caja 3: 11:42 h", (d) "la caja 3 atendió un 30 % menos de clientes por hora que el promedio".`,
      pasos: [r`(a) y (c) son hechos sueltos, sin elaborar: **datos**.`, r`(b) y (d) resultan de procesar muchos datos y sirven para decidir: **información**.`],
    },
    {
      id: 'e2', fuente: 'Final del 21/03/2025, ejercicio 2',
      enunciado: r`Identificá el **SI central** de EANA y justificá sus características.`,
      pasos: [
        r`El SI central es el de **gestión del tránsito aéreo**: recibe datos de radares, planes de vuelo y comunicaciones, y los convierte en información para los controladores.`,
        r`**Integrado**: comparte datos con mantenimiento (estado de los radares) y seguridad operacional (incidentes).`,
        r`**Jerarquizado**: el controlador ve su sector en tiempo real; la gerencia, indicadores de demoras e incidentes.`,
        r`**Modular y perfeccionable**: se agregan nuevos sensores o módulos sin rehacer el sistema.`,
        r`La información tiene que ser sobre todo **oportuna y exacta**: un dato de posición con segundos de atraso no sirve.`,
      ],
    },
    {
      id: 'e3', fuente: 'Laudon cap. 1',
      enunciado: r`Describí entrada, procesamiento, salida y retroalimentación del sistema de cobro en cajas de un súper.`,
      pasos: [
        r`**Entrada**: códigos de barras escaneados, cantidades, forma de pago.`,
        r`**Procesamiento**: buscar precios, aplicar descuentos (10 % en efectivo), calcular el total, autorizar la tarjeta.`,
        r`**Salida**: ticket, comprobante del POS, actualización del stock.`,
        r`**Retroalimentación**: el reporte de diferencias en el cierre de caja, que lleva a corregir precios mal cargados.`,
      ],
    },
    {
      id: 'e4', fuente: 'Laudon cap. 1',
      enunciado: r`Un súper compra lectores de código de barras nuevos, pero los cajeros siguen tipeando los códigos a mano porque nadie los capacitó. ¿Qué dimensión se descuidó?`,
      pasos: [r`La tecnología está. Falló la dimensión de **organización** (capacitación, procedimientos, cultura) y de **administración** (nadie planificó el cambio).`],
      respuesta: r`Un SI no es solo tecnología: sin las otras dos dimensiones no da resultados.`,
    },
    {
      id: 'e5', fuente: 'Laudon cap. 1',
      enunciado: r`Un sistema de inventario cuesta $8.000.000 por año (equipo, personal y operación) y se estima que reduce las pérdidas por vencimientos en $5.000.000 y los quiebres de stock en $4.500.000 por año. ¿Se justifica?`,
      pasos: [r`Beneficios tangibles: ~5.000.000 + 4.500.000 = 9.500.000~.`, r`~9.500.000 − 8.000.000 = 1.500.000~ a favor, sin contar los intangibles (mejor servicio).`],
      respuesta: r`Sí: el valor supera al costo.`,
    },
  ],
  preguntas: [
    { id: 'm15-q1', p: r`Los hechos en bruto, sin organizar, son…`, opciones: ['información', 'datos', 'conocimiento', 'retroalimentación'], ok: 1, por: r`La información son datos con forma útil.` },
    { id: 'm15-q2', p: r`¿Cuáles son las tres dimensiones de un SI según Laudon?`, opciones: ['Hardware, software, redes y bases de datos', 'Organización, administración y tecnología', 'Entrada, proceso y salida', 'Datos, información y conocimiento'], ok: 1, por: r`Por eso un SI es más que tecnología.` },
    { id: 'm15-q3', p: r`La salida que vuelve para evaluar o corregir la entrada es la…`, opciones: ['retroalimentación', 'salida', 'base de datos', 'red'], ok: 0, por: r`Igual que en la TGS.` },
    { id: 'm15-q4', p: r`Un SI que comparte datos entre módulos sin cargarlos dos veces es…`, opciones: ['modular', 'integrado', 'flexible', 'jerarquizado'], ok: 1, por: r`Ser modular es otra cosa: poder cambiar partes.` },
    { id: 'm15-q5', p: r`¿Cuál es un costo de conversión?`, opciones: ['El sueldo anual del gerente general de la empresa', 'Migrar los datos del sistema viejo al nuevo', 'El alquiler', 'La publicidad'], ok: 1, por: r`Junto con el período de prueba en paralelo.` },
    { id: 'm15-q6', p: r`Información que llega cuando ya no sirve para decidir falla en ser…`, opciones: ['exacta', 'oportuna', 'completa', 'relevante'], ok: 1, por: r`Oportuna es a tiempo.` },
  ],
};
