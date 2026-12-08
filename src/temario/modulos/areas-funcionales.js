const r = String.raw;

export default {
  intro: r`Antes de dibujar un organigrama hay que saber **qué hace** una empresa. La Unidad 3 parte de las seis actividades de Fayol y llega a las **siete áreas funcionales**, cada una con sus funciones básicas y derivadas. De acá salen los nombres de las gerencias y departamentos del organigrama.`,
  teoria: [
    {
      id: 'fayol', titulo: 'De Fayol a las funciones operativas',
      texto: r`Henri Fayol sintetizó la actividad de una empresa en **6 actividades**:

1. **Técnica** (producción).
2. **Comercial** (compra, venta y permutas).
3. **Financiera** (búsqueda y administración de capitales).
4. **De seguridad** (protección de bienes y personas).
5. **Contable** (inventarios, balance, costos, estadísticas).
6. **Administrativa** (previsión, organización, mando, coordinación y control).

Son **funciones operativas**: las actividades distintas que hay que realizar para alcanzar el objetivo de la empresa. No hay que confundirlas con las **funciones corporativas** (las del administrador: planear, organizar, dirigir, controlar), que se aplican dentro de cada función operativa: para producir o vender hay que planear, organizar, ejecutar y controlar.

Las funciones operativas tienen tres niveles:

| Nivel | Qué abarca | Ejemplo |
|---|---|---|
| **Área funcional** | Un campo genérico de actividades | Producción |
| **Función básica** | Un campo amplio dentro del área | Ingeniería industrial |
| **Función derivada** (subfunción) | Un campo especializado dentro de la función básica | Organización de la producción, estudio de procesos |`,
    },
    {
      id: 'siete', titulo: 'Las siete áreas funcionales',
      texto: r`| Área | Objetivo | Funciones básicas |
|---|---|---|
| **Producción** | Planear, organizar y administrar la producción de bienes o la prestación de servicios | Ingeniería industrial, ingeniería de fábrica, compras-almacenes-suministros, control de calidad (en servicios: planeamiento y operación del servicio) |
| **Administración** | Que con menos costo y esfuerzo haya mejores comunicaciones y control | Administración general, administración de personal, asesoría letrada, métodos y sistemas administrativos |
| **Comercialización** (marketing) | Planear y operar el proceso integral de venta | Investigación de mercados, publicidad y promoción, administración de ventas, almacenamiento y distribución |
| **Economía y Finanzas** | Obtener y administrar los recursos económicos | Economía, finanzas, contabilidad (costos, presupuestos, auditoría) |
| **Investigación y Desarrollo** | Crear y mejorar productos y tecnologías | Investigación básica y aplicada, desarrollo de nuevos productos, ingeniería de producto |
| **Relaciones Industriales y Públicas** | Las relaciones con el personal y con el exterior | Relaciones industriales (recursos humanos), relaciones públicas (institucionales) |
| **Planeamiento y Control de Gestión** | Un plan coordinador para toda la empresa | Planeamiento político (objetivos), planeamiento operativo (acciones), control de gestión |`,
    },
    {
      id: 'importancia', titulo: 'Qué área pesa más',
      texto: r`No todas las áreas tienen el mismo peso. Depende de dos cosas:

- **El tamaño**: en una empresa chica el dueño concentra todo (produce, administra y vende). Al crecer delega, y recién ahí se distinguen las áreas. I+D y Planeamiento suelen existir solo en las grandes; en las pymes, la ingeniería de producto la hacen los de producción.
- **La actividad**: en una **industria**, Producción es el área fundamental. En una **empresa de servicios** también lo es (en un hospital, la operan médicos y enfermeros). En una de **intermediación comercial**, el área fundamental es **Comercialización** y Producción queda como apoyo logístico (compras, almacenes y control de calidad de lo que revende).

> Comercialización está presente en cualquier empresa: siempre hay algo que vender a un mercado. En las instituciones públicas gratuitas (escuelas, hospitales públicos) igual se lleva una contabilidad de costos.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Cuadernillo U3',
      enunciado: r`¿A qué actividad de Fayol corresponde cada tarea? (a) Pagar sueldos y armar el balance, (b) contratar vigilancia nocturna, (c) pedir un préstamo al banco, (d) negociar el precio con un proveedor.`,
      pasos: [r`(a) El balance es **contable** (pagar sueldos también; administrar el personal ya es de la administrativa).`, r`(b) **Seguridad**.`, r`(c) **Financiera**.`, r`(d) **Comercial** (compras).`],
    },
    {
      id: 'e2', fuente: 'Cuadernillo U3',
      enunciado: r`En un **supermercado**, ¿cuál es el área fundamental y qué queda de Producción?`,
      pasos: [r`Es intermediación comercial: el área fundamental es **Comercialización** (ventas, góndolas, cajas, promociones).`, r`Producción queda como **apoyo logístico**: compras, almacenes (depósito), suministro a las góndolas y control de calidad de lo que revende (vencimientos, cadena de frío).`],
    },
    {
      id: 'e3', fuente: 'Cuadernillo U3',
      enunciado: r`Ubicá en área, función básica y derivada: "estudio de tiempos y métodos en la línea de montaje".`,
      pasos: [r`Área: **Producción**.`, r`Función básica: **Ingeniería industrial**.`, r`Función derivada: **Organización de la producción** (estudios del trabajo, de tiempos, de métodos).`],
    },
    {
      id: 'e4', fuente: 'Final del 21/03/2025',
      enunciado: r`EANA tiene gerencias de Operaciones de tránsito aéreo, Infraestructura (mantenimiento de radares), Seguridad operacional, Administración y Finanzas y Recursos Humanos. Relacioná cada una con un área funcional.`,
      pasos: [
        r`Operaciones de tránsito aéreo: **Producción** (operación del servicio, el área fundamental).`,
        r`Infraestructura: **Producción** (ingeniería de fábrica: mantenimiento de instalaciones y equipos).`,
        r`Seguridad operacional: **Producción** (control de calidad del servicio) o **Planeamiento y Control de Gestión**.`,
        r`Administración y Finanzas: **Administración** y **Economía y Finanzas**.`,
        r`Recursos Humanos: **Relaciones Industriales**.`,
      ],
    },
    {
      id: 'e5', fuente: 'Cuadernillo U3',
      enunciado: r`¿Por qué una ferretería de barrio con 3 empleados no tiene "áreas" aunque haga compras, ventas y contabilidad?`,
      pasos: [r`Por el **tamaño**: el dueño concentra todas las funciones (compra, vende, lleva las cuentas).`, r`Las áreas se distinguen recién cuando la empresa crece y necesita **delegar** funciones, responsabilidad y autoridad.`],
    },
  ],
  preguntas: [
    { id: 'm12-q1', p: r`¿Cuántas actividades distinguió Fayol?`, opciones: ['4', '5', '6', '7'], ok: 2, por: r`Técnica, comercial, financiera, de seguridad, contable y administrativa.` },
    { id: 'm12-q2', p: r`¿Cuántas áreas funcionales estudia la cátedra?`, opciones: ['5', '6', '7', '9'], ok: 2, por: r`Producción, Administración, Comercialización, Economía y Finanzas, I+D, Relaciones Industriales y Planeamiento y Control de Gestión.` },
    { id: 'm12-q3', p: r`En una empresa de intermediación comercial, el área fundamental es…`, opciones: ['Producción', 'Comercialización', 'I+D', 'Planeamiento'], ok: 1, por: r`Producción queda como apoyo logístico.` },
    { id: 'm12-q4', p: r`"Ingeniería industrial" es, dentro de Producción, una…`, opciones: ['área funcional', 'función básica', 'función derivada', 'función corporativa'], ok: 1, por: r`Sus derivadas: organización de la producción, estudio de procesos…` },
    { id: 'm12-q5', p: r`Planear, organizar, dirigir y controlar son funciones…`, opciones: ['operativas de cada área, como producir o vender', 'corporativas (del administrador)', 'derivadas', 'básicas de Producción'], ok: 1, por: r`Se aplican dentro de cada función operativa.` },
    { id: 'm12-q6', p: r`¿Qué área suele existir solo en las grandes empresas?`, opciones: ['Comercialización', 'Producción', 'Investigación y Desarrollo', 'Administración'], ok: 2, por: r`Por el costo de laboratorios y personal muy calificado.` },
    { id: 'm12-q7', p: r`Investigación de mercados es una función básica de…`, opciones: ['Comercialización', 'I+D', 'Planeamiento', 'Administración'], ok: 0, por: r`Junto con publicidad, administración de ventas y distribución.` },
  ],
};
