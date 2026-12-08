const r = String.raw;

export default {
  intro: r`Las organizaciones son **sistemas sociales**: su elemento central es la persona. Antes de estudiar la empresa, la Unidad 2 mira cómo se comporta el hombre frente a otras personas y frente al grupo, y cómo llega a la satisfacción o a la frustración.`,
  teoria: [
    {
      id: 'conducta', titulo: 'La conducta del hombre en las organizaciones',
      texto: r`- La **psicología** estudia al hombre como un sistema dinámico de alta complejidad: sus procesos psíquicos internos generan una conducta exterior.
- La **sociología** estudia al hombre como parte de los sistemas sociales que él mismo crea: el medio social influye en su conducta.
- La **concepción sistémica** junta las dos: la conducta es consecuencia de acciones propias **y** de las que impone el medio social.

### Relaciones persona-persona

En las relaciones humanas **no hay un principio de acción y reacción** como en la física (al caminar empujamos el suelo y el suelo nos empuja). La reacción cambia de persona a persona y en la misma persona según su ánimo:

- Una misma reacción ante acciones distintas (alguien responde siempre con indiferencia, lo traten bien o le griten).
- Reacciones distintas ante una misma acción.`,
    },
    {
      id: 'grupo', titulo: 'Relaciones persona-grupo: Hawthorne',
      texto: r`El **experimento de Hawthorne** (1927-1932, coordinado por **Elton Mayo**) dio origen a la Teoría de las Relaciones Humanas. Conclusiones:

- Los empleados no se motivan solo por factores externos (salario, condiciones físicas): hay **factores psicológicos** que afectan la productividad.
- El **nivel de integración social** tiene relación directa con el nivel de producción.
- Lo que produce un obrero no depende de su habilidad sino de las **normas del grupo**: quien produce más o menos de lo "socialmente aceptado" pierde el respeto de sus colegas, y muchos prefieren producir (y ganar) menos antes que arriesgar esas relaciones.
- La buena relación entre las obreras y la supervisora aumentó la productividad.`,
    },
    {
      id: 'satisfaccion', titulo: 'Satisfacción y frustración',
      texto: r`El hombre se propone un objetivo (por ejemplo, recibirse de ingeniero en Sistemas) y genera conductas para alcanzarlo. Siempre aparece una **barrera de obstáculos** (exámenes, dinero, tiempo).

1. Si con una **conducta superadora** vence la barrera, alcanza la **satisfacción** (no necesariamente alegría).
2. Si no la vence, puede **darse por fracasado** y cae en la **frustración**.
3. O puede cambiar el objetivo primario por uno **secundario**, con una barrera más fácil. Si lo logra, obtiene una **satisfacción secundaria**; si no, también termina frustrado.

### Características de los sistemas sociales

Son **abiertos adaptativos**: intercambian con el ambiente buscando adaptarse y alcanzan un equilibrio dinámico (homeostasis). Sus características: globalismo o totalidad, entropía, comportamiento probabilístico, constitución de partes menores, interdependencia de partes, frontera, morfogénesis y homeostasis.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Cuadernillo U2',
      enunciado: r`Una estudiante quiere aprobar Análisis Matemático I en el primer cuatrimestre, pero trabaja y no llega. Decide cursarla el año siguiente y aprobar este año Sistemas y Procesos de Negocio, que la aprueba. Recorré el proceso de satisfacción/frustración.`,
      pasos: [
        r`Objetivo primario: aprobar Análisis I. Barrera: el tiempo que le quita el trabajo.`,
        r`No supera la barrera, pero no se da por fracasada: cambia a un objetivo **secundario** con una barrera más baja (SyPN).`,
        r`Lo alcanza: **satisfacción secundaria**.`,
      ],
    },
    {
      id: 'e2', fuente: 'Cuadernillo U2',
      enunciado: r`En una fábrica se paga por pieza. Aun así, casi todos los operarios hacen unas 200 piezas por día, aunque podrían hacer 260. ¿Qué explica Hawthorne?`,
      pasos: [r`El volumen lo fija una **norma del grupo**, no la habilidad individual.`, r`Quien se pase de 200 arriesga el respeto de sus compañeros, y muchos prefieren ganar menos antes que perder esas relaciones.`],
    },
    {
      id: 'e3', fuente: 'Cuadernillo U2',
      enunciado: r`¿Por qué no se puede aplicar "acción y reacción" a las relaciones persona-persona? Da un ejemplo.`,
      pasos: [r`En física, a la misma acción corresponde siempre la misma reacción.`, r`Si un jefe felicita a dos empleados, uno se motiva y el otro sospecha que le van a pedir horas extra: misma acción, reacciones distintas.`],
    },
    {
      id: 'e4', fuente: 'Cuadernillo U2',
      enunciado: r`Mostrá con un ejemplo que un club de barrio es un sistema social **abierto adaptativo**.`,
      pasos: [r`Abierto: recibe cuotas, socios nuevos y subsidios, y entrega actividades deportivas a la comunidad.`, r`Adaptativo: si los chicos dejan el fútbol por el pádel, el club arma canchas de pádel para mantener a sus socios (homeostasis).`],
    },
    {
      id: 'e5', fuente: 'Cuadernillo U2',
      enunciado: r`¿Qué diferencia hay entre la mirada psicológica, la sociológica y la sistémica de la conducta?`,
      pasos: [r`Psicológica: la conducta sale de los procesos internos de la persona.`, r`Sociológica: la conducta la moldea el medio social.`, r`Sistémica: las dos cosas a la vez, más los demás factores de la organización.`],
    },
  ],
  preguntas: [
    { id: 'm06-q1', p: r`¿Quién coordinó el experimento de Hawthorne?`, opciones: ['Frederick Taylor', 'Elton Mayo', 'Henri Fayol', 'Max Weber'], ok: 1, por: r`Entre 1927 y 1932; originó la Teoría de las Relaciones Humanas.` },
    { id: 'm06-q2', p: r`Según Hawthorne, lo que produce un obrero depende sobre todo de…`, opciones: ['su inteligencia y su capacitación técnica previa al ingreso', 'su habilidad manual', 'las normas del grupo al que pertenece', 'el salario'], ok: 2, por: r`Producir fuera de la norma social cuesta el respeto de los colegas.` },
    { id: 'm06-q3', p: r`Si una persona no vence la barrera y cambia a un objetivo más alcanzable que logra, obtiene…`, opciones: ['frustración', 'satisfacción secundaria', 'satisfacción primaria', 'entropía'], ok: 1, por: r`Es el camino de los objetivos alternativos.` },
    { id: 'm06-q4', p: r`Los sistemas sociales son…`, opciones: ['cerrados y determinísticos', 'abiertos adaptativos', 'cerrados adaptativos', 'abiertos determinísticos simples'], ok: 1, por: r`Intercambian con el ambiente buscando adaptarse.` },
    { id: 'm06-q5', p: r`En las relaciones persona-persona…`, opciones: ['rige el principio de acción y reacción, igual que en la física', 'la reacción varía con la persona y su estado de ánimo', 'siempre hay frustración', 'no hay conducta'], ok: 1, por: r`No hay una reacción fija para cada acción.` },
    { id: 'm06-q6', p: r`¿Cuál NO es una característica de los sistemas sociales según el cuadernillo?`, opciones: ['Morfogénesis', 'Homeostasis', 'Comportamiento determinístico simple', 'Interdependencia de partes'], ok: 2, por: r`Su comportamiento es probabilístico.` },
  ],
};
