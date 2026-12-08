const r = String.raw;

export default {
  intro: r`El ejercicio del organigrama vale 2,50 puntos en el final: dibujarlo según la norma IRAM, marcar departamentalizaciones, **codificar**, calcular la **dotación** y escribir la **descripción literal**. Este módulo hace todo eso con el ejemplo resuelto por la cátedra, Rosa S.A. En el laboratorio podés cambiar la gente de cada unidad y ver cómo se recalcula.`,
  teoria: [
    {
      id: 'norma', titulo: 'Qué es un organigrama y qué dice la norma',
      texto: r`> **Organigrama**: representación gráfica simplificada de la estructura **formal** de una organización o de una parte (IRAM 34.504).

Sirve como **medio de información** (cada miembro ve su lugar) y como **herramienta de análisis** y diseño de estructuras. Tiene límites: solo muestra lo formal y se desactualiza, por eso debe llevar la fecha de vigencia y la resolución que lo aprobó. El detalle de funciones va al **manual de organización** (IRAM 34.505: contenido, objetivos, jerarquía, autoridad, control, misiones y funciones, atribuciones, delegación, reemplazos, información, relaciones, responsabilidades, organigramas y régimen de autorizaciones).

Los elementos de la norma:

- **Entegrama**: el rectángulo de cada unidad. Arriba el **nombre** del cargo; abajo a la izquierda el **código** y abajo a la derecha la **dotación** (cantidad de subordinados).
- **Líneas de dependencia jerárquica**: llenas. Son los canales formales de comunicación.
- **Líneas de dependencia funcional** o de asesoramiento: de trazo (punteadas).
- **Niveles**: se marcan con líneas horizontales y su nombre al costado. Arriba los **cuerpos colegiados** (directorio, asamblea); 1.er nivel gerencia general; 2.º gerencias de áreas; 3.º departamentos; 4.º divisiones; 5.º secciones.

~~~
┌──────────────────────────┐
│  Gerencia de Producción  │
├────────────┬─────────────┤
│   12.000   │     35      │
└────────────┴─────────────┘
   código        dotación
~~~`,
    },
    {
      id: 'codificacion', titulo: 'Codificación',
      texto: r`El código es un número con **tantos dígitos como niveles de línea** tenga el organigrama; la posición del dígito es el nivel jerárquico. Se usa para todos los sistemas de información (costos, contabilidad, control de gestión).

1. La gerencia general es ~10.000~ (con 5 niveles).
2. Cada unidad **copia el código de su jefe** y pone, en la posición de **su** nivel, su número de orden entre los hermanos de ese nivel (de izquierda a derecha).
3. Los dígitos a la derecha quedan en 0.
4. Los **asesores** llevan el código de la unidad a la que asesoran más ~/A~; los **comités**, ~/C~.
5. Los **cuerpos colegiados** se numeran ~20.000~, ~30.000~…

~~~
Gerencia General ........................... 10.000
├ Gerencia de Comercialización ............. 11.000   (2.º nivel, 1.ª)
│ ├ Asesor en estudio de mercado ........... 11.000/A
│ ├ Departamento de Publicidad ............. 11.100   (3.er nivel, 1.º)
│ └ Departamento de Ventas ................. 11.200   (3.er nivel, 2.º)
│   └ División Zona San Miguel de Tucumán .. 11.210   (4.º nivel, 1.ª)
│     └ Sección Clientes minoristas ........ 11.212   (5.º nivel, 2.ª)
└ Gerencia de Producción ................... 12.000
  ├ Departamento Resmas de papel A4 ........ 12.100
  └ Sección Almacenamiento (salta niveles) . 12.001   (5.º nivel, 1.ª)
Directorio ................................. 20.000
~~~

> Si una unidad depende directamente de un jefe dos niveles más arriba (la sección de Almacenamiento cuelga de la Gerencia de Producción), igual usa el dígito de **su propio nivel**: ~12.001~, no ~12.300~.`,
    },
    {
      id: 'dotacion', titulo: 'Dotación y descripción literal',
      texto: r`La **dotación** de una unidad es la cantidad de personas que tiene a cargo:

~~~
dotación(u) = gente propia de u + Σ (dotación(jefatura hija) + 1)
~~~

Se suma de abajo hacia arriba: cada jefatura aporta su dotación **más ella misma**. En Rosa S.A. el asesor no se cuenta.

~~~
Zona Gran SMT  = (15 + 1) + (20 + 1)                     = 37
Ventas         = (27 + 1) + (37 + 1)                     = 66
Producción     = (18 + 1) + (8 + 1) + (6 + 1)            = 35
Gerente General                                           = 133
~~~

La **descripción literal** es la otra forma de representar la estructura, en texto. Un artículo para la máxima autoridad y uno por cada unidad del 2.º nivel que tenga dependientes, con apartados numerados:

> **Artículo 1°:** Gerencia General (10.000), dependen de ella: 1) Gerencia de Comercialización (11.000), 2) Gerencia de Producción (12.000), 3) Gerencia de Recursos Humanos (13.000).
>
> **Artículo 2°:** Gerencia de Comercialización (11.000), dependen de ella: 1) Departamento de Publicidad (11.100), 2) Departamento de Ventas (11.200), el Asesor en estudio de mercado (11.000/A).
> 1) Departamento de Publicidad (11.100), dependen: 1) División Publicidad en medios masivos (11.110), 2) División Promoción en la vía pública (11.120).`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Cuadernillo U3 (Rosa S.A.)', lab: 'organigrama',
      enunciado: r`Codificá las secciones de clientes de la zona Gran San Miguel de Tucumán de Rosa S.A.`,
      pasos: [
        r`Comercialización es la 1.ª gerencia: ~11.000~. Ventas es su 2.º departamento: ~11.200~.`,
        r`Zona Gran SMT es la 2.ª división de Ventas: ~11.220~.`,
        r`Mayoristas es la 1.ª sección: ~11.221~; minoristas, la 2.ª: ~11.222~.`,
      ],
      respuesta: r`11.221 y 11.222.`,
    },
    {
      id: 'e2', fuente: 'Cuadernillo U3 (Rosa S.A.)', lab: 'organigrama',
      enunciado: r`Calculá la dotación de la Gerencia de Comercialización de Rosa S.A. (Publicidad: 4 en medios masivos y 11 en vía pública; zona SMT: 10 mayoristas y 15 minoristas; zona Gran SMT: 15 y 20).`,
      pasos: [
        r`Publicidad: ~(4 + 1) + (11 + 1) = 17~.`,
        r`Zona SMT: ~(10 + 1) + (15 + 1) = 27~. Zona Gran SMT: ~16 + 21 = 37~.`,
        r`Ventas: ~(27 + 1) + (37 + 1) = 66~.`,
        r`Comercialización: ~(17 + 1) + (66 + 1) = 85~ (el asesor no se suma).`,
      ],
      respuesta: r`85. Para la GG: RR. HH. tiene ~(9 + 1) = 10~, así que ~(85 + 1) + (35 + 1) + (10 + 1) = 133~.`,
    },
    {
      id: 'e3', fuente: 'Cuadernillo U3',
      enunciado: r`Una empresa tiene GG con un Comité de Calidad, y tres gerencias: Administración, Producción y Ventas. Producción tiene dos departamentos: Planta 1 y Planta 2. Codificá con 3 niveles.`,
      pasos: [r`Con 3 niveles el código tiene 3 dígitos: GG ~100~.`, r`Comité: ~100/C~. Gerencias: ~110~, ~120~, ~130~.`, r`Planta 1: ~121~; Planta 2: ~122~.`],
    },
    {
      id: 'e4', fuente: 'Cuadernillo U3',
      enunciado: r`En un entegrama, ¿qué va en cada parte? ¿Y cómo se dibuja la relación con un asesor?`,
      pasos: [r`Arriba el nombre del cargo; abajo a la izquierda el código y abajo a la derecha la dotación.`, r`El asesor se une con una línea **punteada** a la unidad que asesora, al costado (no debajo, porque no está en la cadena de mando).`],
    },
    {
      id: 'e5', fuente: 'Final del 21/03/2025, ejercicio 4 c',
      enunciado: r`El final pide "aplicar normas IRAM e indicar modificaciones" sobre un organigrama dado. ¿Qué errores típicos hay que buscar?`,
      pasos: [
        r`Unidades sin entegrama completo (falta código o dotación).`,
        r`Asesores dibujados con línea llena o en la cadena de mando.`,
        r`Unidades de un nivel dibujadas a la altura de otro (un departamento al nivel de las divisiones).`,
        r`Falta la escala de niveles a un costado, los cuerpos colegiados arriba o el título, la fecha y la aprobación.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm14-q1', p: r`¿Qué norma IRAM regula los organigramas?`, opciones: ['IRAM 34.504', 'IRAM 34.505', 'ISO 9001 (gestión de la calidad)', 'IRAM 34.514'], ok: 0, por: r`La 34.505 trata el manual de organización; la 34.514, los niveles.` },
    { id: 'm14-q2', p: r`En el entegrama, el código va…`, opciones: ['arriba', 'abajo a la izquierda', 'abajo a la derecha', 'afuera'], ok: 1, por: r`Abajo a la derecha va la dotación.` },
    { id: 'm14-q3', p: r`El asesor de la gerencia 12.000 se codifica…`, opciones: ['12.100', '12.000/A', '13.000', '12.000/C'], ok: 1, por: r`/C es para los comités.` },
    { id: 'm14-q4', p: r`Una jefatura con 4 personas a cargo aporta a la dotación de su jefe…`, opciones: ['4', '5', '1', '0'], ok: 1, por: r`Su gente más ella misma.` },
    { id: 'm14-q5', p: r`¿Cuál es la dotación del gerente general de Rosa S.A.?`, opciones: ['120', '133', '134', '85'], ok: 1, por: r`Sin contar al asesor.` },
    { id: 'm14-q6', p: r`El directorio se codifica…`, opciones: ['00.000', '10.000', '20.000', 'no se codifica'], ok: 2, por: r`Los cuerpos colegiados van 20.000, 30.000…` },
    { id: 'm14-q7', p: r`Las líneas de dependencia jerárquica se dibujan…`, opciones: ['punteadas', 'llenas', 'dobles', 'con flechas'], ok: 1, por: r`Las punteadas son de asesoramiento o funcionales.` },
  ],
};
