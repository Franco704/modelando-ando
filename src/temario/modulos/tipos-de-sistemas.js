const r = String.raw;

export default {
  intro: r`Cada nivel de la organización necesita un tipo de sistema distinto. El final pide clasificar tres SI del caso según Laudon: **operativo, gerencial, estratégico o de conocimiento**. Este módulo arma la pirámide (TPS, MIS, DSS, ESS) y suma las aplicaciones empresariales (ERP, SCM, CRM y KMS).`,
  teoria: [
    {
      id: 'piramide', titulo: 'La pirámide de sistemas',
      texto: r`| Sistema | Nivel | Para qué | Ejemplo |
|---|---|---|---|
| **TPS** (procesamiento de transacciones) | Operativo | Registra las transacciones diarias y rutinarias: ventas, pagos, nóminas, inventario. Es la base de los demás | El sistema de cajas del súper |
| **MIS** (información gerencial) | Medio | Resume e informa sobre el desempeño, con informes periódicos sacados de los TPS. Decisiones estructuradas | Informe mensual de ventas por sucursal |
| **DSS** (apoyo a decisiones) | Medio | Modelos y análisis para decisiones **semiestructuradas** o únicas, con "¿qué pasa si…?" | Simular el precio que maximiza la ganancia |
| **ESS** (apoyo a ejecutivos) | Alto (estratégico) | Decisiones **no estructuradas**; combina datos internos y externos en tableros | Tablero del gerente general con tendencias del mercado |

~~~
                 ▲   ESS        estratégico: no estructuradas
                ▲▲▲  MIS · DSS  gerencial: estructuradas y semiestructuradas
              ▲▲▲▲▲▲ TPS        operativo: transacciones rutinarias
~~~

Los **sistemas de trabajo del conocimiento** (KWS) atienden a los trabajadores del conocimiento (ingenieros, diseñadores, científicos) que crean información nueva: estaciones CAD, herramientas de diseño. En el final aparecen como la cuarta categoría: *de conocimiento*.

> Truco para el examen: preguntate **quién lo usa** y **qué tipo de decisión toma**. Si registra operaciones, es TPS; si resume en informes fijos, MIS; si permite simular, DSS; si es un tablero para la dirección con datos externos, ESS.`,
    },
    {
      id: 'empresariales', titulo: 'Aplicaciones empresariales',
      texto: r`Los sistemas de la pirámide suelen estar separados por área. Las **aplicaciones empresariales** cruzan las áreas y los niveles:

| Aplicación | Qué integra |
|---|---|
| **ERP** (sistema empresarial) | Los procesos internos de manufactura, finanzas, ventas y RR. HH. en una sola base de datos |
| **SCM** (cadena de suministro) | Las relaciones con los **proveedores**: compras, logística, inventario compartido |
| **CRM** (relación con el cliente) | Las relaciones con los **clientes**: ventas, marketing, servicio, fidelización |
| **KMS** (administración del conocimiento) | Captar, guardar y distribuir el conocimiento y la experiencia de la empresa |

Además están las **intranets** (redes internas), las **extranets** (abiertas a proveedores y clientes autorizados) y el comercio, los negocios y el gobierno electrónicos (e-commerce, e-business, e-government).`,
    },
    {
      id: 'decisiones', titulo: 'Tipos de decisión',
      texto: r`| Decisión | Cómo es | Nivel | Sistema |
|---|---|---|---|
| **Estructurada** | Repetitiva, rutinaria, con un procedimiento definido | Operativo | TPS, MIS |
| **Semiestructurada** | Parte tiene respuesta clara y parte requiere juicio | Medio | DSS, MIS |
| **No estructurada** | Nueva, sin procedimiento; depende del criterio de quien decide | Alto | ESS |

Ejemplos: reponer cuando el stock baja de 20 unidades (estructurada); decidir en qué sucursal hacer una promoción (semiestructurada); abrir o no un local en otra provincia (no estructurada).`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Final del 21/03/2025, ejercicio 2', lab: 'piramide-de-sistemas',
      enunciado: r`EANA usa: (a) un sistema que registra cada plan de vuelo y cada autorización, (b) un **CMMS** (sistema de gestión de mantenimiento) que programa el mantenimiento de radares, (c) un **ERP** para administración y finanzas, (d) un tablero con indicadores de demoras, incidentes y presupuesto para el directorio. Clasificá según Laudon.`,
      pasos: [
        r`(a) Registra transacciones rutinarias: **TPS, nivel operativo**.`,
        r`(b) Registra las órdenes de trabajo (TPS) y además informa el estado de los equipos a los jefes de mantenimiento: **operativo/gerencial**. Lo más defendible: **MIS**, si se usa para planificar y controlar el mantenimiento.`,
        r`(c) Es una **aplicación empresarial** que integra áreas; en lo que registra es operativo, en sus reportes es gerencial.`,
        r`(d) Combina datos internos para la alta dirección y decisiones no estructuradas: **ESS, estratégico**.`,
      ],
      respuesta: r`Justificá siempre con quién lo usa y qué decisión apoya: hay más de una clasificación aceptable para el CMMS y el ERP.`,
    },
    {
      id: 'e2', fuente: 'Laudon cap. 2',
      enunciado: r`Clasificá en TPS, MIS, DSS o ESS: (a) el sistema de liquidación de sueldos, (b) un modelo que calcula cuántas cajas abrir según la cantidad de clientes esperada, (c) el informe semanal de faltantes por góndola, (d) un tablero con la participación de mercado de la cadena frente a la competencia.`,
      pasos: [r`(a) **TPS**.`, r`(b) Simula escenarios: **DSS**.`, r`(c) Informe periódico resumido: **MIS**.`, r`(d) Datos externos para la dirección: **ESS**.`],
    },
    {
      id: 'e3', fuente: 'Laudon cap. 2',
      enunciado: r`Fresco Market quiere un programa de puntos para fidelizar clientes y además compartir su stock con los proveedores para que repongan solos. ¿Qué aplicaciones empresariales necesita?`,
      pasos: [r`La fidelización es relación con clientes: **CRM**.`, r`Compartir stock con proveedores es la cadena de suministro: **SCM**.`],
    },
    {
      id: 'e4', fuente: 'Laudon cap. 2',
      enunciado: r`¿Por qué se dice que el TPS es la base de la pirámide?`,
      pasos: [r`Genera los datos de cada operación.`, r`El MIS los resume, el DSS los usa en sus modelos y el ESS los condensa: sin TPS, los demás no tienen de dónde sacar información interna.`],
    },
    {
      id: 'e5', fuente: 'Laudon cap. 2',
      enunciado: r`Clasificá la decisión: (a) aprobar un reintegro de menos de $5.000, (b) fijar el presupuesto de publicidad del próximo trimestre, (c) fusionarse con otra cadena.`,
      pasos: [r`(a) Regla clara: **estructurada**.`, r`(b) Datos históricos más criterio: **semiestructurada**.`, r`(c) Única y estratégica: **no estructurada**.`],
    },
  ],
  preguntas: [
    { id: 'm16-q1', p: r`El sistema que registra las ventas diarias es un…`, opciones: ['ESS', 'DSS', 'TPS', 'MIS'], ok: 2, por: r`Nivel operativo.` },
    { id: 'm16-q2', p: r`Un sistema que permite simular "¿qué pasa si…?" para decisiones semiestructuradas es un…`, opciones: ['TPS', 'DSS', 'MIS', 'KMS'], ok: 1, por: r`Apoyo a decisiones, nivel medio.` },
    { id: 'm16-q3', p: r`El ESS atiende al nivel…`, opciones: ['operativo', 'medio', 'estratégico', 'de conocimiento'], ok: 2, por: r`Decisiones no estructuradas.` },
    { id: 'm16-q4', p: r`La aplicación que integra la relación con los proveedores es…`, opciones: ['CRM', 'SCM', 'ERP', 'KMS'], ok: 1, por: r`Supply Chain Management.` },
    { id: 'm16-q5', p: r`La decisión de abrir una sucursal en otro país es…`, opciones: ['estructurada', 'semiestructurada', 'no estructurada', 'operativa'], ok: 2, por: r`Única, sin procedimiento.` },
    { id: 'm16-q6', p: r`Un MIS produce sobre todo…`, opciones: ['transacciones', 'informes periódicos resumidos', 'diseños CAD', 'simulaciones'], ok: 1, por: r`Sacados de los TPS.` },
    { id: 'm16-q7', p: r`Un ERP…`, opciones: ['es solo de RR. HH.', 'integra los procesos internos en una sola base de datos', 'es un tablero de indicadores para el directorio y la alta gerencia', 'reemplaza a los clientes'], ok: 1, por: r`Manufactura, finanzas, ventas y RR. HH.` },
  ],
};
