const r = String.raw;

export default {
  intro: r`El TP 1 pide clasificar un sistema con **cinco criterios** y justificar cada respuesta. Son siempre los mismos y cada uno tiene su autor. La clave está en la justificación: decir *por qué* con un dato del caso.`,
  teoria: [
    {
      id: 'criterios', titulo: 'Los cinco criterios',
      texto: r`| Criterio | Tipos | Cómo distinguirlos |
|---|---|---|
| **Según sus elementos** (Bertalanffy) | Concretos / abstractos | Concretos: existen aunque nadie los mire (equipos, una planta; el hardware). Abstractos: conceptos, planes, hipótesis, ideas (el software) |
| **Según la interacción con el contexto** | Abiertos / cerrados | Abiertos: intercambian energía, materia o información con el ambiente. Cerrados: herméticos; en la realidad no existen, se llama así a los rígidos y programados (un reloj, un termómetro) |
| **Según su comportamiento** (Stafford Beer) | Determinístico simple / determinístico complejo / probabilístico simple / probabilístico complejo | ¿Se puede predecir el resultado? ¿Tiene pocos o muchos elementos? |
| **Según el grado de control** | Lineales / estables | Lineales: no varían o lo hacen en ciclos repetitivos (termostato). Estables: cambian y se ajustan al tiempo y los recursos (una empresa que regula su stock según la demanda) |
| **Según su origen** | Naturales / artificiales | Naturales: están en la naturaleza (físicos y vivientes). Artificiales: los crea y mantiene el hombre |`,
    },
    {
      id: 'beer', titulo: 'El comportamiento según Stafford Beer',
      texto: r`Beer cruza dos preguntas: **¿cuántos elementos e interrelaciones tiene?** (simple o complejo) y **¿se puede predecir?** (determinístico o probabilístico).

| | Determinístico (se conoce el resultado) | Probabilístico (hay incertidumbre) |
|---|---|---|
| **Simple** | Una mesa de billar, el cerrojo de una ventana | Tirar una moneda, el control estadístico de calidad |
| **Complejo** | Una calculadora, un microondas (si no hace lo esperado, "funciona mal") | El inventario de una empresa, el caudal de un río, el reflejo condicionado |

> Un sistema **complejo probabilístico** no se puede predecir con exactitud, pero sí describir probabilísticamente. Casi todas las organizaciones caen acá: tienen muchas personas fuertemente interrelacionadas.`,
    },
    {
      id: 'origen', titulo: 'Naturales y artificiales',
      texto: r`**Naturales**: sirven a sus propios fines.

- *Físicos*: estelares (galaxias, sistemas solares), geológicos (ríos, cordilleras), moleculares.
- *Vivientes*: plantas, animales, el ser humano, y también manadas, tribus, grupos sociales.

**Artificiales**: creados, organizados y mantenidos por el hombre.

- *Sociales*: personas con un fin común; también las organizaciones de leyes, doctrinas y costumbres.
- *Colecciones organizadas de ideas*: el sistema decimal Dewey de las bibliotecas.
- *De transporte*, *de comunicación* (internet, el correo, las señas de un agente de tránsito), *de manufactura*, *financieros* (contabilidad, bolsa).
- *Automatizados*: interactúan con computadoras. Tienen hardware, software, personas (usuarios y operadores), datos y procedimientos. Se subclasifican por aplicación o en sistemas en línea, de tiempo real, de apoyo a decisiones y basados en el conocimiento.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'TP 1 de 2024', lab: 'clasificador-de-sistemas',
      enunciado: r`Clasificá el supermercado **Fresco Market** con los cinco criterios, justificando.`,
      pasos: [
        r`**Elementos**: concreto. Tiene góndolas, cajas registradoras, POS, depósito y personas que existen más allá del analista (también tiene planes, pero predomina lo físico).`,
        r`**Contexto**: abierto. Recibe mercadería de proveedores, dinero de clientes, autorizaciones de las emisoras de tarjetas; entrega productos y tickets.`,
        r`**Comportamiento**: complejo probabilístico. Muchas secciones y personas interrelacionadas; no se puede predecir cuántos clientes llegan ni qué compran, solo estimarlo.`,
        r`**Grado de control**: estable. Ajusta reposición, cajas abiertas y compras según la demanda y las fluctuaciones del mercado.`,
        r`**Origen**: artificial (social): lo crearon y lo mantienen personas con un fin común.`,
      ],
    },
    {
      id: 'e2', fuente: 'Cuadernillo U1',
      enunciado: r`Clasificá según su comportamiento: (a) un semáforo de tiempo fijo, (b) un dado, (c) un ascensor, (d) la cotización del dólar.`,
      pasos: [
        r`(a) Pocos elementos y resultado previsible: **determinístico simple**.`,
        r`(b) Pocos elementos, resultado impredecible: **probabilístico simple**.`,
        r`(c) Mecanismo complicado (motor, sensores, controlador) pero predecible: **determinístico complejo**.`,
        r`(d) Muchísimos actores interrelacionados; solo se estima: **probabilístico complejo**.`,
      ],
    },
    {
      id: 'e3', fuente: 'Cuadernillo U1',
      enunciado: r`¿Por qué el cuadernillo dice que "en la realidad no existen sistemas cerrados"? ¿Por qué entonces se habla de ellos?`,
      pasos: [
        r`Todo sistema intercambia algo con su ambiente (un reloj necesita energía y pierde calor).`,
        r`Se llama "cerrados" a los sistemas completamente estructurados y rígidos, con salida invariable, que intercambian muy poco: considerarlos cerrados permite estudiarlos.`,
      ],
    },
    {
      id: 'e4', fuente: 'Cuadernillo U1',
      enunciado: r`En una computadora, ¿qué parte es un sistema concreto y qué parte uno abstracto?`,
      pasos: [r`El **hardware** existe físicamente: concreto.`, r`El **software** es una construcción simbólica, producto del pensamiento: abstracto.`],
    },
    {
      id: 'e5', fuente: 'Cuadernillo U1',
      enunciado: r`¿Un termostato es lineal o estable según el grado de control? ¿Y una empresa?`,
      pasos: [r`El termostato repite siempre el mismo ciclo (prende y apaga): **lineal**.`, r`La empresa cambia y se ajusta al tiempo y a los recursos (por ejemplo, modifica producción y ventas según la demanda): **estable**.`],
    },
  ],
  preguntas: [
    { id: 'm04-q1', p: r`Una idea, un plan o una hipótesis son sistemas…`, opciones: ['concretos', 'abstractos', 'cerrados, porque no intercambian con el ambiente', 'naturales'], ok: 1, por: r`Existen en el pensamiento de las personas.` },
    { id: 'm04-q2', p: r`La clasificación por comportamiento (determinístico/probabilístico, simple/complejo) es de…`, opciones: ['Bertalanffy', 'Stafford Beer', 'Miller', 'Fayol'], ok: 1, por: r`Usa la complejidad y la predictibilidad.` },
    { id: 'm04-q3', p: r`Una calculadora es un sistema…`, opciones: ['determinístico complejo', 'probabilístico simple', 'probabilístico complejo', 'determinístico simple'], ok: 0, por: r`Mecanismo complicado pero totalmente predecible.` },
    { id: 'm04-q4', p: r`Las organizaciones, según la interacción con el contexto, son…`, opciones: ['cerradas', 'abiertas', 'lineales', 'naturales'], ok: 1, por: r`Intercambian recursos, información y productos con el entorno.` },
    { id: 'm04-q5', p: r`El sistema decimal Dewey de una biblioteca es un sistema artificial de…`, opciones: ['transporte', 'manufactura', 'colección organizada de ideas', 'comunicación'], ok: 2, por: r`Es el ejemplo del cuadernillo.` },
    { id: 'm04-q6', p: r`Tirar una moneda es un sistema…`, opciones: ['determinístico simple', 'probabilístico simple', 'determinístico complejo', 'cerrado'], ok: 1, por: r`Pocos elementos, resultado impredecible.` },
    { id: 'm04-q7', p: r`Según el grado de control, un sistema que se ajusta al tiempo y a los recursos es…`, opciones: ['lineal', 'cerrado', 'estable', 'abstracto'], ok: 2, por: r`Por ejemplo, una empresa que regula su stock según la demanda.` },
  ],
};
