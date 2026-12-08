const r = String.raw;

export default {
  intro: r`El ejercicio 3 del final pide clasificar la organización del caso con una tabla de criterios: cada acierto vale 0,20 puntos. Este módulo junta los criterios del cuadernillo de la Unidad 2 y las estructuras de Laudon, con la forma de justificar cada uno.`,
  teoria: [
    {
      id: 'criterios', titulo: 'Los criterios del cuadernillo',
      texto: r`| Criterio | Opciones | Ejemplo |
|---|---|---|
| **Propiedad del capital** | Privada / pública (estatal) / mixta | Una pyme familiar / YPF |
| **Fines** | Con fines de lucro / sin fines de lucro | Un súper / un club de fútbol (aunque tenga superávit) |
| **Mercado que cubre** (ámbito) | Local / provincial / regional (NOA, NEA) / nacional / internacional / multinacional | Línea de ómnibus interurbana / La Serenísima / Techint |
| **Tamaño** (cantidad de empleados) | Micro (hasta 5) / pequeña (6 a 50) / mediana (51 a 200) / grande (más de 200) | Una tapicería / la UTN |
| **Actividad socioeconómica** | Social / de intermediación comercial / productora de bienes o servicios | Un club / un súper / una fábrica |
| **Sector de la economía** | Primario (extractivo) / secundario (manufactura) / terciario (servicios) | Una mina / un ingenio / un banco |

Además, la tabla del final suma:

- **Formalidad**: formal (estructura, normas y manuales escritos) o informal.
- **Centralización**: centralizada (las decisiones se toman arriba) o descentralizada.
- **Forma jurídica**: unipersonal, cooperativa, SRL, SA (y, para el Estado, sociedad del Estado o SA con participación estatal).

> Cuidado con dos trampas: *sin fines de lucro* no quiere decir "sin actividad económica" (un club monta espectáculos para cubrir costos), y una **panadería** que hace pan es productora (secundario), mientras que el almacén que lo revende es de intermediación comercial.`,
    },
    {
      id: 'laudon', titulo: 'Las estructuras de Laudon',
      texto: r`Laudon (cap. 3) clasifica las organizaciones por su estructura, siguiendo a Mintzberg:

| Tipo | Descripción | Ejemplo |
|---|---|---|
| **Empresarial** | Joven y pequeña, en un entorno que cambia rápido. Estructura simple; la maneja un solo emprendedor | Una startup |
| **Burocracia mecánica** | Grande, en un entorno de cambio lento, productos estándar. Dominada por un grupo de alta gerencia centralizado | Una fábrica mediana |
| **Burocracia divisional** | Varias burocracias mecánicas, cada una con un producto o servicio distinto, bajo una oficina central | General Motors |
| **Burocracia profesional** | Basada en el conocimiento: los productos dependen de la experiencia de los profesionales. Los jefes de departamento tienen autoridad débil | Estudios jurídicos, hospitales, escuelas |
| **Adhocracia** | Fuerza de tarea que responde a entornos que cambian rápido; equipos multidisciplinarios de especialistas, administración central débil | Consultoras, firmas de investigación |`,
    },
    {
      id: 'justificar', titulo: 'Cómo justificar en el examen',
      texto: r`Cada respuesta va con un **dato del caso**. La fórmula es "*Es X porque (dato del enunciado)*":

- "Es **grande** porque tiene más de 200 empleados (el caso habla de dotaciones en todos los aeropuertos del país)."
- "Es de capital **público**: sus acciones son del Estado nacional."
- "Es del sector **terciario**: presta un servicio (la navegación aérea), no extrae ni fabrica."
- "Es **nacional**: cubre todo el espacio aéreo argentino."

Si el caso no da el dato, decilo y elegí lo más razonable, aclarando el supuesto. Es mejor que dejar la celda vacía.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Final del 21/03/2025, ejercicio 3', lab: 'clasificador-de-organizaciones',
      enunciado: r`Clasificá **EANA** (Empresa Argentina de Navegación Aérea, sociedad del Estado que presta los servicios de navegación aérea en todo el país).`,
      pasos: [
        r`Estructura (Laudon): **burocracia profesional**. Su servicio depende del conocimiento de profesionales (controladores, técnicos de radares).`,
        r`Fines: **con fines de lucro** en lo formal (es una sociedad anónima que cobra tasas por sus servicios); su objetivo principal es el servicio público. Es un caso para justificar con cuidado.`,
        r`Formalidad: **formal**, con normas, procedimientos y estructura escrita (lo exige la seguridad aérea).`,
        r`Sector: **terciario** (servicios). Tamaño: **grande** (más de 200 empleados).`,
        r`Capital: **público**. Ámbito: **nacional**. Forma jurídica: **SA** (sociedad del Estado).`,
      ],
      respuesta: r`Grande, pública, nacional, SA, profesional, formal, terciaria. Los dos casilleros dudosos (lucro, centralización) se justifican con lo que diga el caso.`,
    },
    {
      id: 'e2', fuente: 'TP 2 de 2024, caso 1',
      enunciado: r`Juguetes del Norte produce y vende juguetes; empezó como una tienda local y hoy opera en varias ciudades del país, con unos 180 empleados (ventas, administración y logística). Clasificala por tamaño, sector y fines.`,
      pasos: [r`Tamaño: 180 está entre 51 y 200, así que es **mediana**.`, r`Sector: fabrica juguetes, es **secundario** (además vende en sus tiendas).`, r`Fines: **con fines de lucro**; capital **privado**.`],
      respuesta: r`Mediana, secundaria, privada, con fines de lucro. Ojo: los 40 operarios de la actividad 2 son solo la fábrica, no el total de empleados.`,
    },
    {
      id: 'e3', fuente: 'Cuadernillo U2',
      enunciado: r`Clasificá el **Club Atlético Tucumán** por fines, actividad y sector.`,
      pasos: [r`Fines: **sin fines de lucro** (aunque venda entradas y tenga superávit, su objetivo es la actividad deportiva).`, r`Actividad: **social**.`, r`Sector: terciario, porque presta un servicio (deporte, recreación).`],
    },
    {
      id: 'e4', fuente: 'Cuadernillo U2',
      enunciado: r`¿Qué estructura de Laudon tiene cada una? (a) Un estudio contable con 15 contadores, (b) una consultora que arma equipos por proyecto, (c) una embotelladora con línea de producción estándar, (d) una app creada hace 6 meses por dos socios.`,
      pasos: [r`(a) **Burocracia profesional**.`, r`(b) **Adhocracia**.`, r`(c) **Burocracia mecánica**.`, r`(d) **Empresarial**.`],
    },
    {
      id: 'e5', fuente: 'Cuadernillo U2',
      enunciado: r`Una cooperativa tabacalera de Tucumán acopia y vende el tabaco de sus socios sin procesarlo. ¿Forma jurídica y sector?`,
      pasos: [r`Forma jurídica: **cooperativa**.`, r`Comercializa productos primarios sin manufacturarlos: el cultivo es **primario**; la cooperativa en sí hace **intermediación comercial** (terciario). Hay que elegir y justificar según lo que haga la organización, no el producto.`],
    },
  ],
  preguntas: [
    { id: 'm08-q1', p: r`Una empresa con 51 empleados es…`, opciones: ['micro', 'pequeña', 'mediana', 'grande'], ok: 2, por: r`Mediana: de 51 a 200.` },
    { id: 'm08-q2', p: r`Un supermercado, según la actividad socioeconómica, es una empresa…`, opciones: ['social, porque atiende a la comunidad', 'de intermediación comercial', 'del sector primario', 'del sector secundario'], ok: 1, por: r`No manufactura: compra y revende.` },
    { id: 'm08-q3', p: r`Un ingenio azucarero pertenece al sector…`, opciones: ['primario', 'secundario', 'terciario', 'cuaternario'], ok: 1, por: r`Transforma la caña (materia prima) en azúcar.` },
    { id: 'm08-q4', p: r`Una organización basada en el conocimiento de sus profesionales, como un hospital, es una…`, opciones: ['burocracia mecánica', 'adhocracia', 'burocracia profesional', 'empresa empresarial'], ok: 2, por: r`Los jefes de departamento tienen autoridad débil.` },
    { id: 'm08-q5', p: r`¿Un club de fútbol que obtiene superávit tiene fines de lucro?`, opciones: ['Sí, porque gana dinero', 'No: su objetivo es la actividad deportiva', 'Solo si cotiza en bolsa', 'Depende del tamaño'], ok: 1, por: r`El superávit cubre los costos de su objetivo social.` },
    { id: 'm08-q6', p: r`Una empresa que atiende el NOA es, según el mercado que cubre…`, opciones: ['local', 'regional', 'nacional', 'multinacional'], ok: 1, por: r`Regional: zonas geográficas como NOA o NEA.` },
    { id: 'm08-q7', p: r`La estructura de Laudon que responde a entornos que cambian rápido con equipos multidisciplinarios es la…`, opciones: ['adhocracia', 'burocracia divisional', 'burocracia mecánica', 'profesional'], ok: 0, por: r`Una "fuerza de tarea".` },
  ],
};
