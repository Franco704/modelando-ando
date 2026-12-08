const r = String.raw;

export default {
  intro: r`¿Cómo usa una empresa los sistemas de información para competir, y qué límites éticos tiene? Laudon (capítulos 3 y 4) responde con las **cinco fuerzas de Porter**, cuatro estrategias genéricas, la **cadena de valor** y, del lado ético, cinco dimensiones morales y seis principios para decidir.`,
  teoria: [
    {
      id: 'porter', titulo: 'Las cinco fuerzas de Porter',
      texto: r`La posición de una empresa depende de cinco fuerzas de su entorno:

1. **Competidores tradicionales**: los que ya están en el mercado.
2. **Nuevos participantes**: empresas que pueden entrar. Las barreras de entrada (capital, marca, tecnología) los frenan.
3. **Productos y servicios sustitutos**: otros que cubren la misma necesidad (el streaming para el videoclub).
4. **Clientes**: su poder crece si pueden cambiar fácilmente de proveedor.
5. **Proveedores**: su poder crece si son pocos y la empresa no puede cambiarlos.

### Las cuatro estrategias genéricas (y cómo ayudan los SI)

| Estrategia | Idea | Ejemplo y SI |
|---|---|---|
| **Liderazgo en costos** | Precios más bajos que la competencia | Walmart: reposición continua que avisa al proveedor en cada venta |
| **Diferenciación de productos** | Productos o servicios nuevos o únicos | Apple, Google, Netflix |
| **Enfoque en nichos** | Un mercado específico, atendido mejor que nadie | Hoteles que conocen los gustos de cada huésped (CRM) |
| **Intimidad con clientes y proveedores** | Lazos fuertes que suben el costo de cambiar | Amazon recuerda las preferencias; SCM con los proveedores |`,
    },
    {
      id: 'cadena', titulo: 'La cadena de valor',
      texto: r`El **modelo de la cadena de valor** (Porter) muestra en qué actividades conviene aplicar los SI para ganar ventaja competitiva.

| Actividades primarias (producen y entregan valor) | Actividades de apoyo (las hacen posibles) |
|---|---|
| Logística de entrada | Infraestructura (administración, gerencia) |
| Operaciones (producción) | Recursos humanos |
| Ventas y marketing | Tecnología (I+D, mejora de procesos) |
| Servicio (postventa) | Abastecimiento (compras) |
| Logística de salida | |

Se usa con **benchmarking** (comparar con estándares de la industria) y **mejores prácticas**. Las empresas también forman una **red de calidad**: el valor se crea junto con proveedores, socios y clientes.

Otras ideas del capítulo: la **sinergia** entre unidades (2 + 2 = 5, como en la TGS), las **competencias básicas** (lo que la empresa hace mejor que nadie) y los **efectos de red** (cuantos más usuarios, más vale la plataforma).`,
    },
    {
      id: 'etica', titulo: 'Ética en la era de la información',
      texto: r`**Ética**: principios del bien y el mal que las personas, como agentes libres, usan para guiar su conducta. Los SI plantean dilemas nuevos porque abaratan recopilar, cruzar y analizar datos.

### Las cinco dimensiones morales

1. **Derechos y obligaciones de información** (privacidad).
2. **Derechos y obligaciones de propiedad** (propiedad intelectual).
3. **Rendición de cuentas y control** (quién responde por los daños).
4. **Calidad del sistema** (qué nivel de calidad exigir para proteger a las personas).
5. **Calidad de vida** (qué valores preservar).

### Los seis principios éticos candidatos

| Principio | Pregunta |
|---|---|
| **Regla dorada** | ¿Haría a otros lo que quiero que me hagan? |
| **Imperativo categórico de Kant** | Si todos hicieran esto, ¿la organización o la sociedad podría sobrevivir? |
| **Regla del cambio de Descartes** | Si no se puede repetir una acción muchas veces, no se debería hacer ni una vez |
| **Principio utilitarista** | ¿Qué acción logra el mayor valor? |
| **Aversión al riesgo** | ¿Qué acción produce el menor daño o costo potencial? |
| **"No hay comida gratis"** | Lo que creó otro tiene dueño y probablemente quiera una compensación |`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Laudon cap. 3', lab: 'cinco-fuerzas',
      enunciado: r`Analizá las cinco fuerzas para **Fresco Market** (un súper de barrio).`,
      pasos: [
        r`**Competidores**: las cadenas grandes y los autoservicios cercanos.`,
        r`**Nuevos participantes**: un "chino" o un súper de cercanía que abre a dos cuadras (barreras bajas).`,
        r`**Sustitutos**: las compras online con entrega a domicilio y las apps de delivery.`,
        r`**Clientes**: tienen mucho poder; cambian de súper sin costo.`,
        r`**Proveedores**: las grandes marcas imponen precios y condiciones a un súper chico.`,
      ],
    },
    {
      id: 'e2', fuente: 'Laudon cap. 3',
      enunciado: r`¿Qué estrategia genérica sigue cada uno? (a) Un súper mayorista que vende por bulto al menor precio, (b) una dietética que solo vende productos sin TACC, (c) una cafetería que guarda cómo toma el café cada cliente y se lo prepara sin preguntar.`,
      pasos: [r`(a) **Liderazgo en costos**.`, r`(b) **Enfoque en un nicho**.`, r`(c) **Intimidad con el cliente**.`],
    },
    {
      id: 'e3', fuente: 'Laudon cap. 3',
      enunciado: r`En Fresco Market, ubicá en la cadena de valor: (a) recepción de mercadería, (b) línea de cajas, (c) capacitación de cajeros, (d) reparto a domicilio.`,
      pasos: [r`(a) **Logística de entrada** (primaria).`, r`(b) **Ventas** (primaria).`, r`(c) **Recursos humanos** (apoyo).`, r`(d) **Logística de salida** (primaria).`],
    },
    {
      id: 'e4', fuente: 'Laudon cap. 4',
      enunciado: r`Un súper quiere vender a una aseguradora los datos de compras de sus clientes (cuánto alcohol y cigarrillos compra cada uno). ¿Qué dimensión moral está en juego y qué dirían dos principios?`,
      pasos: [
        r`Dimensión: **derechos y obligaciones de información** (privacidad).`,
        r`**Regla dorada**: ¿me gustaría que mi súper le pasara mis compras a mi aseguradora? No.`,
        r`**Kant**: si todos los comercios vendieran los datos de sus clientes, nadie confiaría en dar sus datos: no se sostiene.`,
      ],
      respuesta: r`No debería hacerlo sin el consentimiento informado de los clientes.`,
    },
    {
      id: 'e5', fuente: 'Laudon cap. 4',
      enunciado: r`Un empleado copia el software con licencia de la empresa para usarlo en su emprendimiento. ¿Qué dimensión y qué principio aplican?`,
      pasos: [r`Dimensión: **derechos y obligaciones de propiedad** (propiedad intelectual).`, r`Principio: **"no hay comida gratis"**: el software lo creó alguien que espera una compensación.`],
    },
  ],
  preguntas: [
    { id: 'm17-q1', p: r`¿Cuál NO es una de las cinco fuerzas de Porter?`, opciones: ['Nuevos participantes', 'Sustitutos', 'Poder de los proveedores', 'Cultura organizacional'], ok: 3, por: r`Son competidores, nuevos participantes, sustitutos, clientes y proveedores.` },
    { id: 'm17-q2', p: r`Walmart y su sistema de reposición continua son el ejemplo de…`, opciones: ['diferenciación de productos y servicios', 'liderazgo en costos', 'enfoque en nicho', 'ética'], ok: 1, por: r`Precios bajos gracias a la eficiencia.` },
    { id: 'm17-q3', p: r`En la cadena de valor, Recursos humanos es una actividad…`, opciones: ['primaria', 'de apoyo', 'de logística', 'de venta'], ok: 1, por: r`Junto con infraestructura, tecnología y abastecimiento.` },
    { id: 'm17-q4', p: r`"Si no se puede repetir muchas veces, no se debería hacer ni una vez" es la regla de…`, opciones: ['Kant', 'Descartes', 'la regla dorada', 'el utilitarismo'], ok: 1, por: r`La regla del cambio.` },
    { id: 'm17-q5', p: r`Elegir la acción que produce el menor daño potencial es el principio de…`, opciones: ['aversión al riesgo', 'utilitarismo', 'no hay comida gratis', 'Kant'], ok: 0, por: r`El utilitarista busca el mayor valor.` },
    { id: 'm17-q6', p: r`La privacidad corresponde a la dimensión moral de…`, opciones: ['calidad del sistema', 'derechos y obligaciones de información', 'derechos de propiedad', 'calidad de vida'], ok: 1, por: r`Qué información pueden guardar otros sobre nosotros.` },
    { id: 'm17-q7', p: r`El streaming, para un cine, es…`, opciones: ['un proveedor', 'un sustituto', 'un nuevo participante', 'un cliente'], ok: 1, por: r`Cubre la misma necesidad de otra forma.` },
  ],
};
