const r = String.raw;

export default {
  intro: r`Planear es la primera función del administrador, y el **diagrama de Gantt** es la herramienta para planificar un proyecto en el tiempo. El TP 2 lo pide con GanttProject: tareas con precedencias, días hábiles y la duración total. Acá aprendés a calcularlo a mano para poder verificar lo que muestra el programa.`,
  teoria: [
    {
      id: 'que-es', titulo: 'Qué es un diagrama de Gantt',
      texto: r`Lo inventó **Henry Gantt** en 1917. Es una herramienta gráfica que muestra las tareas de un proyecto y su relación con el tiempo:

- Cada **fila** es una tarea (actividad o suceso).
- Las **columnas** son las unidades de tiempo (horas, días, semanas, meses).
- Cada tarea es una **barra horizontal**: el extremo izquierdo es el inicio y el derecho, el fin.
- Las **flechas** unen una tarea con las que dependen de ella: la siguiente no puede empezar hasta que termine la anterior.
- Las tareas pueden ir en **cadena** (secuenciales) o en **paralelo** (simultáneas).

Una línea vertical en la fecha de hoy muestra el avance: a su izquierda, lo terminado; a la derecha, lo que falta. Si la barra de una tarea en curso no llega a la línea, está **demorada**.

Además se marcan los **acontecimientos** (hitos): eventos importantes que no son tareas, como la entrega de un documento o una reunión. Se dibujan con un rombo o un triángulo invertido y tienen duración cero. Conviene no pasar de 15 o 20 tareas por hoja; si hay más, se arman diagramas de detalle.`,
    },
    {
      id: 'calculo', titulo: 'Calcular fechas y el camino crítico',
      texto: r`1. **Inicio temprano** de una tarea = el **mayor** de los fines de sus predecesoras (si no tiene, el día 0).
2. **Fin** = inicio + duración.
3. La **duración del proyecto** es el mayor de los fines.
4. Yendo hacia atrás, el **inicio tardío** de una tarea es el menor inicio tardío de sus sucesoras menos su duración.
5. **Holgura** = inicio tardío − inicio temprano: cuánto puede atrasarse sin atrasar el proyecto.
6. El **camino crítico** son las tareas con holgura cero. Si una de ellas se atrasa un día, el proyecto entero se atrasa un día.

> Cuando el enunciado dice "trabajan de lunes a viernes", las duraciones son **días hábiles**: el día siguiente a un viernes es el lunes. GanttProject hace lo mismo si se marcan sábado y domingo como no laborables.`,
    },
    {
      id: 'tp2', titulo: 'El proyecto del TP 2 resuelto',
      texto: r`Lanzamiento de un producto, inicio el viernes 24 de mayo de 2024:

| Tarea | Dur. | Pred. | Inicio | Fin | Holgura |
|---|---|---|---|---|---|
| T1 Investigación de mercado | 15 | | 24/05/24 | 13/06/24 | 0 |
| T2 Diseño de producto | 35 | T1 | 14/06/24 | 01/08/24 | 0 |
| T3 Desarrollo de prototipo | 70 | T2 | 02/08/24 | 07/11/24 | 1 |
| T4 Pruebas de prototipo | 20 | T3 | 08/11/24 | 05/12/24 | 26 |
| T5 Producción de material de marketing | 38 | T2 | 02/08/24 | 24/09/24 | 0 |
| T6 Campaña de marketing | 50 | T5 | 25/09/24 | 03/12/24 | 0 |
| T7 Ensamblaje del producto | 45 | T3 | 08/11/24 | 09/01/25 | 1 |
| T8 Entrenamiento del personal de ventas | 28 | T6 | 04/12/24 | 10/01/25 | 0 |
| T9 Lanzamiento del producto | 10 | T4, T7, T8 | 13/01/25 | 24/01/25 | 0 |

~~~
Camino crítico: T1 → T2 → T5 → T6 → T8 → T9
                15 + 35 + 38 + 50 + 28 + 10 = 176 días hábiles
Otro camino:    T1 → T2 → T3 → T7 → T9 = 175 días (holgura de 1 día)
~~~

El proyecto dura **176 días hábiles** y termina el viernes 24 de enero de 2025. Lo que se observa: la rama del marketing (T5, T6, T8) es la que manda, aunque el prototipo (T3, 70 días) sea la tarea más larga; las pruebas (T4) tienen 26 días de margen.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'TP 2 de 2024, actividad 4', lab: 'gantt',
      enunciado: r`En el proyecto del TP 2, ¿qué pasa si la tarea T3 (desarrollo de prototipo) se atrasa 3 días?`,
      pasos: [r`T3 tiene holgura 1: el primer día de atraso se absorbe.`, r`Con 3 días, T7 termina 3 días más tarde: el camino T1-T2-T3-T7-T9 pasa a 178 días.`, r`Ese camino se vuelve el crítico.`],
      respuesta: r`El proyecto se atrasa 2 días (178 hábiles) y cambia el camino crítico.`,
    },
    {
      id: 'e2', fuente: 'TP 2 de 2024', lab: 'gantt',
      enunciado: r`¿Por qué T9 empieza recién el 13/01/2025 si T4 termina el 05/12/2024?`,
      pasos: [r`T9 tiene tres predecesoras: T4, T7 y T8.`, r`Su inicio es el **mayor** de los fines: T8 termina el viernes 10/01/2025.`, r`El siguiente día hábil es el lunes 13/01/2025.`],
    },
    {
      id: 'e3', fuente: 'Cuadernillo U2',
      enunciado: r`Un proyecto: A (3 días), B (5 días, después de A), C (2 días, después de A), D (4 días, después de B y C). Duración y camino crítico.`,
      pasos: [r`A: 0–3. B: 3–8. C: 3–5. D empieza en max(8, 5) = 8 y termina en 12.`, r`C tiene holgura ~8 − 5 = 3~.`],
      respuesta: r`12 días; camino crítico A → B → D.`,
    },
    {
      id: 'e4', fuente: 'Cuadernillo U2',
      enunciado: r`Una tarea de 4 días hábiles empieza un jueves. ¿Qué día termina?`,
      pasos: [r`Día 1 jueves, día 2 viernes, sábado y domingo no cuentan, día 3 lunes, día 4 martes.`],
      respuesta: r`El martes siguiente.`,
    },
    {
      id: 'e5', fuente: 'Cuadernillo U2',
      enunciado: r`¿Qué diferencia hay entre una tarea y un acontecimiento en un Gantt? Da un ejemplo de cada uno en el proyecto del TP 2.`,
      pasos: [r`Una **tarea** consume tiempo y recursos: "Campaña de marketing", 50 días.`, r`Un **acontecimiento** es un punto de control de duración cero: "Prototipo aprobado" al terminar T4, o "Producto lanzado" al final.`],
    },
  ],
  preguntas: [
    { id: 'm11-q1', p: r`¿Quién creó el diagrama de Gantt?`, opciones: ['Henry Gantt', 'Henri Fayol', 'Frederick Taylor', 'Michael Porter'], ok: 0, por: r`En 1917.` },
    { id: 'm11-q2', p: r`Una tarea con dos predecesoras empieza…`, opciones: ['cuando termina la primera', 'cuando terminan las dos', 'al mismo tiempo que ellas', 'el día 0'], ok: 1, por: r`El inicio es el mayor de los fines.` },
    { id: 'm11-q3', p: r`El camino crítico está formado por las tareas…`, opciones: ['más largas', 'con holgura cero', 'que empiezan primero', 'con más recursos'], ok: 1, por: r`Si se atrasan, se atrasa todo el proyecto.` },
    { id: 'm11-q4', p: r`Un acontecimiento (hito) tiene una duración de…`, opciones: ['un día', 'cero', 'una semana', 'lo que dure el proyecto'], ok: 1, por: r`Es un punto de control, no una tarea.` },
    { id: 'm11-q5', p: r`¿Cuánto dura el proyecto del TP 2 en días hábiles?`, opciones: ['165', '175', '176', '246'], ok: 2, por: r`T1-T2-T5-T6-T8-T9. (246 son los días corridos.)` },
    { id: 'm11-q6', p: r`En el TP 2, la tarea más larga (T3, 70 días)…`, opciones: ['está en el camino crítico', 'tiene 1 día de holgura', 'tiene 26 días de holgura', 'no tiene predecesoras porque arranca el primer día'], ok: 1, por: r`El camino por T3 y T7 suma 175, uno menos que el crítico.` },
  ],
};
