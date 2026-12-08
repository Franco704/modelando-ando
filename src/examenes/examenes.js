// Final y trabajos prácticos resueltos. Cada ítem: { n, tema (módulo), pide?, enunciado, resolucion, nota?, lab? }.
// tipo: 'final' | 'tp'. Los enunciados se transcribieron del material; lo que falta en las fotos se aclara en `detalle`.
const r = String.raw;

export const EXAMENES = [
  {
    id: 'final-2025-03-21', tipo: 'final', unidad: 5, nombre: 'Final del 21/03/2025',
    detalle: 'Caso EANA (Empresa Argentina de Navegación Aérea). Falta la primera hoja del enunciado y el anexo con el organigrama, así que la descripción de la empresa sale de lo que dice la segunda hoja y la resolución del organigrama se muestra con el ejemplo de la cátedra.',
    items: [
      {
        n: '1', tema: 'm03', pide: '2,20 puntos', lab: 'metodologia-sistemica',
        enunciado: r`Aplicar la **metodología sistémica** y representar el **diagrama de bloques**. Objetivo de análisis: *analizar la información de la gestión operativa para monitorear en tiempo real la eficacia del tránsito aéreo y la infraestructura tecnológica asociada*.`,
        resolucion: r`**Paso 1. Objetivo de análisis**: el del enunciado.

**Paso 2. Frontera.** Adentro: gestión del tránsito aéreo (control y monitoreo de vuelos), infraestructura tecnológica (mantenimiento de radares y equipos, con su CMMS) y seguridad operacional (gestión de riesgos, monitoreo de estándares, reporte de incidentes). En el entorno: Administración y Finanzas, Recursos Humanos, las aerolíneas, la ANAC, los proveedores de equipos y el clima (no se pueden modificar desde el sistema o no aportan al objetivo).

**Paso 3. Parámetros.**

| Parámetro | Contenido |
|---|---|
| Entradas | Planes de vuelo, datos de radar y de comunicaciones, órdenes de mantenimiento, reportes de incidentes, energía, personal (controladores, técnicos) |
| Función proceso | Tránsito aéreo: controlar y monitorear vuelos. Infraestructura: programar y ejecutar el mantenimiento. Seguridad: evaluar riesgos y controlar estándares |
| Salidas | Vuelos controlados, indicadores en tiempo real (demoras, disponibilidad de radares, incidentes), informes a la gerencia |
| Retroalimentación | Comparación de los indicadores con los estándares de seguridad y de disponibilidad: alertas que disparan mantenimiento o cambios operativos |

**Paso 4. Diagrama de bloques.** Frontera "EANA, gestión operativa"; adentro los tres subsistemas, con la flecha de "estado de equipos" de Infraestructura a Tránsito y la de "incidentes" de Tránsito a Seguridad; entradas a la izquierda, salidas a la derecha y la retroalimentación volviendo desde los indicadores.

**Paso 5.** Objetivo del sistema: *monitorear en tiempo real la eficacia del tránsito aéreo y de la infraestructura*. Función criterio: *disponibilidad de radares superior al 99 % y cero incidentes graves por fallas de información, medidos mensualmente durante el próximo año*.`,
        nota: r`Lo que se corrige: los cinco pasos en orden, que la frontera sea coherente con el objetivo y que la función criterio sea **medible**.`,
      },
      {
        n: '2', tema: 'm15', pide: '2 puntos (1 + 0,5 + 0,5)', lab: 'piramide-de-sistemas',
        enunciado: r`a) Identificar el **contexto externo e interno**. b) Identificar el **sistema de información central** y justificar sus características. c) Clasificar **tres sistemas de información** según Laudon (operativo, gerencial, estratégico o de conocimiento).`,
        resolucion: r`**a)** Interno: las gerencias (operaciones, infraestructura, seguridad operacional, administración y finanzas, RR. HH.), controladores y técnicos, radares y sistemas. Externo competitivo: aerolíneas y pilotos, la ANAC, proveedores de equipos, aeropuertos. Macroambiente: político-legal (sociedad del Estado, normas de la OACI), económico (presupuesto, tipo de cambio), tecnológico, natural (clima).

**b)** El SI central es el de **gestión del tránsito aéreo**: integra datos de radares, planes de vuelo y comunicaciones. Es *integrado* (comparte datos con mantenimiento y seguridad), *jerarquizado* (el controlador ve su sector; la gerencia, indicadores), *modular y perfeccionable*. Su información tiene que ser **oportuna y exacta**.

**c)**

| Sistema | Tipo | Por qué |
|---|---|---|
| Registro de planes de vuelo y autorizaciones | Operativo (TPS) | Registra las transacciones diarias |
| CMMS de mantenimiento de radares | Gerencial (MIS) | Informa a los jefes el estado de los equipos para planificar y controlar |
| ERP de Administración y Finanzas | Operativo/gerencial | Integra áreas; sus reportes sirven al nivel medio |
| Tablero de indicadores para el directorio | Estratégico (ESS) | Decisiones no estructuradas con datos internos y externos |`,
      },
      {
        n: '3', tema: 'm08', pide: '1,80 puntos (0,20 cada uno)', lab: 'clasificador-de-organizaciones',
        enunciado: r`Clasificar la organización marcando en la tabla: estructura (burocracia mecánica, divisional, profesional), fines, formalidad, centralización, sector, tamaño, capital, ámbito y forma jurídica.`,
        resolucion: r`| Criterio | Respuesta | Justificación |
|---|---|---|
| Estructura | Burocracia profesional | El servicio depende del conocimiento de controladores y técnicos |
| Fines | Con fines de lucro (formal) | Es una S.A. que cobra tasas; su objetivo es el servicio público. Justificar |
| Formalidad | Formal | Normas, procedimientos y estructura escritos (seguridad aérea) |
| Centralización | Centralizada | Las normas y decisiones operativas se fijan desde la conducción nacional; se acepta descentralizada si se justifica por regiones |
| Sector | Terciario | Presta un servicio |
| Tamaño | Grande | Más de 200 empleados |
| Capital | Público | Es del Estado nacional |
| Ámbito | Nacional | Todo el espacio aéreo argentino |
| Forma jurídica | S.A. | Sociedad del Estado |`,
        nota: r`En la hoja corregida aparecen marcados grande, público, nacional, S.A., formal y terciario; profesional y con fines de lucro llevan un signo de pregunta: se aceptan si se justifican.`,
      },
      {
        n: '4', tema: 'm14', pide: '2,50 puntos', lab: 'organigrama',
        enunciado: r`Sobre el organigrama de la "Empresa EANA" (anexo): c) aplicar las **normas IRAM** e indicar modificaciones; d) indicar **tres departamentalizaciones**; e) **codificar**; f) calcular la **dotación**; g) escribir la **descripción literal**.`,
        resolucion: r`El anexo no está en el material, así que se resuelve el procedimiento:

- **c)** Revisar que cada entegrama tenga nombre, código y dotación; que la escala de niveles esté a la izquierda; que los asesores vayan con línea punteada al costado; que cada unidad esté a la altura de su nivel; título, fecha y aprobación.
- **d)** Recuadro punteado + letra + "se aplica departamentalización por… a… porque…". Para EANA: por funciones (las gerencias), por territorio (las regiones o aeropuertos) y por turnos (los controladores).
- **e)** Tantos dígitos como niveles; cada unidad copia el código del jefe y pone su orden en el dígito de su nivel; asesores ~/A~, comités ~/C~, colegiados ~20.000~.
- **f)** De abajo hacia arriba: gente propia + Σ (dotación de cada jefatura + 1).
- **g)** Artículo 1° para la gerencia general; uno por cada gerencia con dependientes, con apartados numerados.

Practicá todo el ejercicio con Rosa S.A. en el laboratorio.`,
      },
      {
        n: '5', tema: 'm20', pide: '1,50 puntos', lab: 'arma-el-proceso',
        enunciado: r`Modelar en BPMN el proceso **"Afectación del espacio aéreo"**: 1) el usuario envía una solicitud con lugar, fecha, horarios y detalles; 2) el área de evaluación recibe y verifica la documentación (declaraciones juradas, certificados); 3) el área responsable analiza los requisitos de seguridad: si se cumplen aprueba, si no rechaza indicando qué corregir; 4) coordinación operativa con el personal operativo; 5) se comunica la decisión.`,
        resolucion: r`Cuatro carriles: Solicitante, Área de evaluación, Área responsable, Personal operativo.

1. Inicio (Solicitante) → *Enviar solicitud* (con el objeto de datos *Solicitud* asociado).
2. *Recibir y revisar documentación* (Evaluación) → XOR *¿Completa y correcta?*. **No** → *Corregir y reenviar* (Solicitante) → vuelve a revisar.
3. **Sí** → *Analizar requisitos de seguridad* (Responsable) → XOR *¿Cumple?*.
4. **Sí** → *Coordinar y autorizar la operación* (Personal operativo). **No** → *Rechazar e indicar qué corregir* (Responsable).
5. Las dos ramas se unen en un XOR → *Comunicar la decisión* (Evaluación) → fin *Decisión recibida*.

Corré el token en el simulador para comprobar que los dos caminos terminan.`,
      },
    ],
  },
  {
    id: 'tp1-2024', tipo: 'tp', unidad: 1, nombre: 'TP 1 de 2024: Fresco Market',
    detalle: 'Metodología sistémica, clasificación y conceptos derivados sobre un supermercado. Se aprueba con 12 o más criterios cumplidos, y los criterios 1 a 5 (los de la metodología) son obligatorios.',
    items: [
      {
        n: '1', tema: 'm03', pide: 'Criterios 1 a 5', lab: 'metodologia-sistemica',
        enunciado: r`Aplicar los **5 pasos de la metodología sistémica** al supermercado Fresco Market, en forma ordenada y consecutiva, con el objetivo de análisis de tu comisión: a) cuellos de botella en la atención al cliente; b) mejoras en la gestión de existencias; c) experiencia de compra y fidelización; d) información de control de existencias para la gerencia.`,
        resolucion: r`Con el **objetivo a** (los otros se resuelven igual, cambiando la frontera; probalos en el laboratorio):

1. **Objetivo de análisis**: conocer posibles cuellos de botella o ineficiencias que estén retrasando el proceso de atención al cliente.
2. **Frontera**: adentro, atención al cliente, línea de cajas y reposición de productos. En el entorno: gerenciamiento (salvo el control de cierre de caja), compras, emisoras de tarjetas (Visa, MasterCard, Ualá) y el procesador, proveedores, bancos.
3. **Parámetros**:
   - *Atención al cliente* (misión: dar seguimiento al cliente y resolver dudas). Actividades: orientar, ofrecer canastos y carros.
   - *Línea de cajas* (misión: cobrar). Actividades: registrar productos (código de barras o precio a mano), cobrar en efectivo con 10 % de descuento o con tarjeta por el POS (autorización, cuotas, 3 tickets), embolsar.
   - *Reposición* (misión: colocar los productos para la venta). Actividades: retirar del depósito, desembalar, ordenar por vencimiento según el gráfico del gerenciamiento.
   - Entradas: clientes, productos, dinero, tarjetas, autorización del emisor, gráficos de exhibición. Salidas: productos vendidos, tickets, dinero depositado, cajas aplanadas. Retroalimentación: verificación de cierre de caja y de exhibición, filas de espera observadas.
4. **Diagrama de bloques** con los tres subsistemas: Reposición → góndolas → Atención al cliente → Cajas → salidas.
5. **Objetivo del sistema**: reducir el tiempo de espera en la línea de cajas. **Función criterio**: que el promedio de espera baje de 5 minutos en los próximos 3 meses.`,
      },
      {
        n: '2', tema: 'm04', pide: 'Criterios 6 a 10', lab: 'clasificador-de-sistemas',
        enunciado: r`Aplicar los **criterios de clasificación** de los sistemas al caso de tu comisión, justificando cada respuesta.`,
        resolucion: r`Para Fresco Market:

| Criterio | Clasificación | Justificación |
|---|---|---|
| Elementos | Concreto | Góndolas, cajas, POS, depósito y personas existen físicamente |
| Contexto | Abierto | Recibe mercadería, clientes y autorizaciones; entrega productos y tickets |
| Comportamiento | Probabilístico complejo | Muchos elementos interrelacionados; no se sabe cuántos clientes llegan ni qué compran |
| Grado de control | Estable | Ajusta reposición, cajas abiertas y compras según la demanda |
| Origen | Artificial (social) | Lo crearon y lo mantienen personas con un fin común |`,
      },
      {
        n: '3', tema: 'm05', pide: 'Criterios 11 a 20',
        enunciado: r`Describir los **conceptos derivados** aplicados al caso: totalidad, homeostasis, entropía, sinergia, recursividad, teleología, finalidad o propósito, equifinalidad, isomorfismo y morfogénesis.`,
        resolucion: r`| Concepto | En Fresco Market |
|---|---|
| Totalidad | Si la reposición no etiqueta bien, el cajero ingresa precios a mano, la caja se demora y crece la fila |
| Homeostasis | Ante una promoción que vacía góndolas, la reposición trae del depósito; ante más clientes se abren cajas |
| Entropía | Sin control de vencimientos la mercadería se echa a perder; el control de exhibición y de cierre de caja la frena |
| Sinergia | Reposición, atención y cajas coordinadas logran una compra rápida que ninguna lograría sola |
| Recursividad | El súper tiene secciones (carnicería, panadería…) que son sistemas, y él es parte del mercado minorista |
| Teleología | Las actividades se orientan a que el cliente compre y vuelva: por ejemplo, ordenar por vencimiento |
| Finalidad | Vender productos con ganancia satisfaciendo al cliente |
| Equifinalidad | El cliente se lleva su compra pagando en efectivo o con tarjeta |
| Isomorfismo | Su proceso de cobro es igual en estructura al de cualquier otro comercio con POS |
| Morfogénesis | Si implementara la venta online (todavía no la tiene), cambiaría su estructura para adaptarse |`,
      },
    ],
  },
  {
    id: 'tp2-2024', tipo: 'tp', unidad: 2, nombre: 'TP 2 de 2024: Juguetes del Norte',
    detalle: 'Clasificación de organizaciones, productividad, punto de equilibrio y diagrama de Gantt. Cada actividad vale 2,5 puntos.',
    items: [
      {
        n: '1', tema: 'm08', pide: '2,5 puntos', lab: 'clasificador-de-organizaciones',
        enunciado: r`Aplicar los criterios de clasificación de las organizaciones al caso de tu comisión (1: Juguetes del Norte; 2: Fundación Global de Desarrollo Sostenible; 3: Escuela Primaria N.° 109; 4: SoftwareTech S.A.).`,
        resolucion: r`| Caso | Capital | Fines | Mercado | Tamaño | Sector |
|---|---|---|---|---|---|
| Juguetes del Norte (180 empleados) | Privado | Con lucro | Regional (opera en varias ciudades) | Mediana | Secundario |
| FGDS (unos mil colaboradores) | Privado | Sin lucro | Internacional | Grande | Terciario |
| Escuela N.° 109 (45 empleados) | Público | Sin lucro | Local | Pequeña | Terciario |
| SoftwareTech S.A. (5 emprendedores) | Privado | Con lucro | Regional (Jujuy, Salta, La Rioja) | Micro | Terciario |`,
      },
      {
        n: '2', tema: 'm09', pide: '2,5 puntos', lab: 'productividad',
        enunciado: r`Juguetes del Norte produce por mes 110.000 juguetes A, 120.000 B y 90.000 C con 40 empleados, 8 h por día, 20 días. a) Productividad del trabajo. Contratan 10 empleados más y la producción de cada juguete sube 25 %: b) ¿aumentó la producción?, c) ¿aumentó la productividad?, d) conclusiones. e) y f) Productividad total y parcial de las cuatro semanas de la tabla.`,
        resolucion: r`~~~
a) 320.000 / (40 × 8 × 20) = 320.000 / 6.400 = 50 juguetes por hora-hombre
b) 320.000 × 1,25 = 400.000: sí, la producción aumentó 25 %
c) 400.000 / (50 × 8 × 20) = 400.000 / 8.000 = 50: la productividad no cambió
~~~

**d)** Producción y horas-hombre crecieron en la misma proporción (25 %): se produce más, pero no se es más productivo.

**e) y f)** (producción / insumos)

| | Semana 1 | Semana 2 | Semana 3 | Semana 4 |
|---|---|---|---|---|
| Total | 2,63 | 2,63 | 2,75 | 2,74 |
| Mano de obra | 8,83 | 8,83 | 10,30 | 10,30 |
| Materiales | 5,34 | 5,34 | 5,34 | 5,34 |
| Otros gastos | 12,50 | 12,50 | 12,50 | 12,50 |

Las semanas 3 y 4 son las más productivas aunque produjeron menos: mejoró la productividad de la mano de obra.`,
      },
      {
        n: '3', tema: 'm10', pide: '2,5 puntos', lab: 'punto-de-equilibrio',
        enunciado: r`Juguete Z: costo $2.400, comisión de venta $200, gastos de alquiler, salarios y servicios $35.000, precio $4.000. a) Punto de equilibrio en unidades y en pesos. b) Gráfica.`,
        resolucion: r`~~~
cv = 2.400 + 200 = 2.600        mc = 4.000 − 2.600 = 1.400
Qo = 35.000 / 1.400 = 25 juguetes
Vo = 25 × 4.000 = $100.000

Comprobación: ventas 100.000 − CV (2.600 × 25 = 65.000) − CF 35.000 = 0
~~~

**b)** Recta de ventas desde el origen; recta de costo total desde $35.000 con pendiente 2.600; se cruzan en (25; 100.000). A la izquierda, pérdida; a la derecha, ganancia.`,
      },
      {
        n: '4', tema: 'm11', pide: '2,5 puntos', lab: 'gantt',
        enunciado: r`Lanzamiento de un producto, de lunes a viernes, desde el 24/05/2024: T1 Investigación de mercado (15 días), T2 Diseño (35, tras T1), T3 Desarrollo de prototipo (70, tras T2), T4 Pruebas (20, tras T3), T5 Material de marketing (38, tras T2), T6 Campaña (50, tras T5), T7 Ensamblaje (45, tras T3), T8 Entrenamiento de ventas (28, tras T6), T9 Lanzamiento (10, tras T4, T7 y T8). a) Duración total y lo que se observa.`,
        resolucion: r`~~~
Camino crítico: T1 → T2 → T5 → T6 → T8 → T9 = 15 + 35 + 38 + 50 + 28 + 10 = 176 días hábiles
Rama del prototipo: T1 → T2 → T3 → T7 → T9 = 175 días (1 día de holgura)
Inicio: viernes 24/05/2024     Fin: viernes 24/01/2025
~~~

Se observa que el marketing, y no el prototipo, define la duración; T4 (pruebas) tiene 26 días de holgura; y T3 y T7 tienen solo un día, así que cualquier atraso del prototipo cambia el camino crítico.`,
        nota: r`GanttProject muestra la misma duración si se configuran sábado y domingo como no laborables. Sin feriados.`,
      },
    ],
  },
];

export const examenPorId = (id) => EXAMENES.find((e) => e.id === id);

// Ítems que tocan un módulo, para la sección "Cómo lo toman" de cada módulo
export const itemsDeModulo = (id) => EXAMENES.flatMap((e) => e.items.filter((i) => i.tema === id).map((i) => ({ ...i, examen: e })));
