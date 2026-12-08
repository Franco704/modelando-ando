const r = String.raw;

export default {
  intro: r`Administrar es trabajar con gente y recursos para alcanzar las metas de la organización, y hacerlo bien se mide con la **productividad**. Este módulo reúne las funciones del administrador (Fayol y Koontz), los niveles gerenciales y sus habilidades, y las cuentas de productividad, eficiencia y efectividad que aparecen en el TP 2.`,
  teoria: [
    {
      id: 'funciones', titulo: 'Las funciones de la administración',
      texto: r`> **Administración** es el proceso de trabajar con gente y recursos para alcanzar las metas organizacionales. Los buenos gerentes son **eficaces** (logran las metas) y **eficientes** (las logran con el mínimo de recursos).

| Fayol (5 funciones) | Koontz (5 funciones) |
|---|---|
| Planear | Planear |
| Organizar | Organizar |
| Coordinar | **Integrar el personal** |
| Dirigir | Dirigir |
| Controlar | Controlar |

La diferencia está en el tercer lugar: Fayol pone *coordinar*; Koontz, *integrar el recurso humano*. Hoy se estudian cuatro: planeación, organización, dirección y control. Las funciones son **interdependientes**.

- **Planear**: definir metas y objetivos con sus estrategias. Sin planeación no hay rumbo.
- **Organizar**: asignar tareas, agrupar actividades en áreas y fijar la autoridad.
- **Dirigir**: motivar, conducir y comunicarse con las personas.
- **Controlar**: medir el desempeño, compararlo con los objetivos y corregir (es la retroalimentación).`,
    },
    {
      id: 'gerentes', titulo: 'Niveles gerenciales y habilidades',
      texto: r`| Nivel | También llamado | Qué hace |
|---|---|---|
| **Alto** | Gerentes estratégicos | Administración general; largo plazo (supervivencia, crecimiento, eficacia); trata con el exterior |
| **Medio** | Gerentes tácticos | Traduce los planes generales en objetivos y actividades específicas; equilibra el corto y el largo plazo |
| **Primera línea** | Gerentes operativos | Supervisa las operaciones; trabaja directo con los empleados |

Tres habilidades:

- **Conceptuales** (y de decisión): ver los problemas complejos y resolverlos. Pesan más cuanto más alto el cargo.
- **Humanas** (interpersonales y de comunicación): liderar, motivar, comunicar. Importan en todos los niveles.
- **Técnicas**: hacer una tarea especializada. Pesan más en la primera línea y menos al subir.`,
    },
    {
      id: 'productividad', titulo: 'Productividad, eficiencia y efectividad',
      texto: r`~~~
                   producción     resultados logrados
Productividad  =  ───────────  =  ───────────────────
                    insumos       recursos empleados
~~~

Sube cuando se producen más salidas con los mismos insumos o las mismas salidas con menos insumos. **Producir más no es ser más productivo**: el ejemplo de las calculadoras.

~~~
Antes:   10.000 calc / (50 pers × 8 h × 25 días) = 10.000 / 10.000 = 1 calc/hh
Después: 12.000 calc / (60 pers × 8 h × 25 días) = 12.000 / 12.000 = 1 calc/hh
~~~

La producción subió 20 %, la productividad no se movió.

| Tipo | Fórmula |
|---|---|
| **Parcial** | Producción / un solo insumo (mano de obra, capital, materiales…) |
| **De factor total** | Producción / (mano de obra + capital) |
| **Total** | Producción / suma de todos los insumos |

- **Eficiencia** = producción real / producción estándar. Una máquina que hace 120 piezas/h con un estándar de 180: ~120 / 180 = 66,67 %~.
- **Efectividad** = grado en que se logran los objetivos.
- **Rentabilidad** = ~G × 100 / PN~ (ganancia sobre patrimonio neto): la eficiencia en el uso del dinero.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Cuadernillo U2, ejemplo 3', lab: 'productividad',
      enunciado: r`La compañía X produjo $1000 con: mano de obra $300, materiales $200, capital $300, energía $100, otros $50. Calculá las productividades parciales, la de factor total y la total.`,
      pasos: [
        r`Parciales: humana ~1000/300 = 3,33~; materiales ~1000/200 = 5~; capital ~1000/300 = 3,33~; energía ~1000/100 = 10~; otros ~1000/50 = 20~.`,
        r`Factor total: ~1000 / (300 + 300) = 1,67~.`,
        r`Total: ~1000 / (300 + 200 + 300 + 100 + 50) = 1000 / 950 = 1,05~.`,
      ],
      respuesta: r`Total 1,05: por cada peso de insumos se producen $1,05.`,
    },
    {
      id: 'e2', fuente: 'TP 2 de 2024', lab: 'productividad',
      enunciado: r`Juguetes del Norte fabrica por mes 110.000 juguetes A, 120.000 B y 90.000 C con 40 operarios que trabajan 8 h durante 20 días. Planea sumar 10 operarios y aumentar la producción 25 %. ¿Mejora la productividad de la mano de obra?`,
      pasos: [
        r`Hoy: ~(110.000 + 120.000 + 90.000) / (40 × 8 × 20) = 320.000 / 6.400 = 50~ juguetes por hora-hombre.`,
        r`Después: producción ~320.000 × 1,25 = 400.000~; horas ~50 × 8 × 20 = 8.000~.`,
        r`~400.000 / 8.000 = 50~ juguetes por hora-hombre.`,
      ],
      respuesta: r`No: la productividad sigue en 50 u/hh. Produce 25 % más, pero también usa 25 % más de horas.`,
    },
    {
      id: 'e3', fuente: 'Cuadernillo U2',
      enunciado: r`Una línea de envasado tiene un estándar de 400 botellas por hora. En el turno noche envasó 340 por hora. ¿Qué eficiencia tuvo?`,
      pasos: [r`Eficiencia = real / estándar = ~340 / 400~.`, r`~= 0,85~.`],
      respuesta: r`85 %.`,
    },
    {
      id: 'e4', fuente: 'TP 2 de 2024', lab: 'productividad',
      enunciado: r`Semana 1 de Juguetes del Norte: producción valorizada $112.400; mano de obra $12.735, materiales $21.041, otros $8.992. Calculá la productividad total y la de la mano de obra.`,
      pasos: [
        r`Insumos totales: ~12.735 + 21.041 + 8.992 = 42.768~.`,
        r`Total: ~112.400 / 42.768 ≈ 2,63~.`,
        r`Mano de obra: ~112.400 / 12.735 ≈ 8,83~.`,
      ],
      respuesta: r`Total ≈ 2,63; mano de obra ≈ 8,83. El laboratorio de productividad tiene las cuatro semanas para comparar.`,
    },
    {
      id: 'e5', fuente: 'Cuadernillo U2',
      enunciado: r`¿Qué función de Fayol está cumpliendo el gerente en cada caso? (a) Arma el presupuesto del año próximo. (b) Compara las ventas reales con las previstas. (c) Reúne a Producción y Ventas para que acuerden las cantidades del mes. (d) Motiva a su equipo después de un mal trimestre.`,
      pasos: [r`(a) **Planear**.`, r`(b) **Controlar**.`, r`(c) **Coordinar** (en Koontz no está como tal).`, r`(d) **Dirigir**.`],
    },
  ],
  preguntas: [
    { id: 'm09-q1', p: r`¿Qué función de Koontz reemplaza a "coordinar" de Fayol?`, opciones: ['Controlar', 'Integrar el personal', 'Planear', 'Presupuestar los recursos de cada área'], ok: 1, por: r`Koontz: planear, organizar, integrar personal, dirigir y controlar.` },
    { id: 'm09-q2', p: r`Si la producción sube 20 % y los insumos también suben 20 %, la productividad…`, opciones: ['sube 20 %', 'no cambia', 'baja', 'se duplica'], ok: 1, por: r`Es el ejemplo de las calculadoras.` },
    { id: 'm09-q3', p: r`Eficiencia es…`, opciones: ['producción real / producción estándar', 'el grado de logro de los objetivos', 'ganancia / patrimonio', 'producción / insumos'], ok: 0, por: r`120/180 = 66,67 % en el ejemplo de la máquina.` },
    { id: 'm09-q4', p: r`La productividad total divide la producción por…`, opciones: ['la mano de obra', 'la mano de obra más el capital', 'la suma de todos los insumos', 'las ventas'], ok: 2, por: r`La de factor total usa solo mano de obra y capital.` },
    { id: 'm09-q5', p: r`Los gerentes tácticos son los de nivel…`, opciones: ['alto', 'medio', 'primera línea', 'operativo'], ok: 1, por: r`Traducen los planes generales en objetivos específicos.` },
    { id: 'm09-q6', p: r`¿Qué habilidad pierde peso a medida que el gerente sube en la organización?`, opciones: ['Conceptual', 'Humana', 'Técnica', 'Ninguna'], ok: 2, por: r`Arriba pesan más las conceptuales.` },
    { id: 'm09-q7', p: r`Ser eficaz es…`, opciones: ['lograr las metas', 'gastar poco', 'producir rápido', 'tener muchos empleados'], ok: 0, por: r`Eficiente es lograrlas con el mínimo de recursos.` },
  ],
};
