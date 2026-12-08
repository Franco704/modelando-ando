const r = String.raw;

export default {
  intro: r`La **estructura** de una organización es la suma de las formas en que se divide el trabajo y se coordina después (Mintzberg). Este módulo recorre los tipos de estructura (lineal, funcional, con asesores, lineo-funcional y con comité) y los criterios de **departamentalización** que el final pide marcar en el organigrama con un recuadro punteado y una letra.`,
  teoria: [
    {
      id: 'linea-staff', titulo: 'Autoridad de línea y de staff',
      texto: r`- **Línea**: autoridad de mando. **Decide y ordena** sobre sus subordinados, en cadena desde la gerencia general hasta abajo.
- **Staff** (asesoría): aporta conocimiento especializado. **Aconseja, no ordena**. Puede elaborar una propuesta a un órgano superior para que éste la transforme en orden.

En el organigrama la línea se dibuja con **trazo continuo** y el staff con **trazo punteado**, al costado de la unidad a la que asesora.

> No confundir: el **jefe funcional** (estructura funcional) da órdenes sobre su especialidad; el **asesor** (estructura con staff) solo da consejos.`,
    },
    {
      id: 'estructuras', titulo: 'Los tipos de estructura',
      texto: r`| Estructura | Cómo es | Ventajas | Desventajas |
|---|---|---|---|
| **Lineal pura o militar** (fayoliana) | Cada escalón tiene un solo jefe; las unidades solo se comunican por la línea de mando | Unidad de mando, sencillez, autoridad y responsabilidad claras, órdenes rápidas | Inflexible, sobrecarga a los jefes, perder a uno es grave. Se usa en micro y pequeñas empresas y en los niveles bajos |
| **Funcional** (Taylor) | Un trabajador recibe órdenes de varios jefes especialistas, cada uno en su función | Máxima especialización | Varias jefaturas: problemas de coordinación. No se aplica pura |
| **Lineal con asesores** (staff) | La línea mantiene la autoridad; los asesores aportan información experta | Mejores soluciones sin perder la unidad de mando | Depende de que la línea use bien al staff y de que el staff no quiera mandar |
| **Lineo-funcional** | Un cargo tiene autoridad sobre **una función** que realizan personas de otros departamentos (no sobre las personas) | Control de normas y procedimientos especializados. Es la de las empresas modernas, junto con línea y staff | Hay que delimitar bien esa autoridad y contar con el ejecutivo de línea |
| **Con comité** | Reuniones de personas calificadas para informar, decidir, asesorar o coordinar; se combina con la lineal | Cooperación, varias visiones | Lentitud; responsabilidad diluida |

Los comités se clasifican por **función** (ejecutivos o directivos, legislativos, de control), por **territorio** (internacionales, nacionales, regionales, provinciales) y por **tiempo** (transitorios o permanentes).`,
    },
    {
      id: 'departamentalizacion', titulo: 'Criterios de departamentalización',
      texto: r`**Departamentalizar** es agrupar las actividades en unidades semiautónomas, porque un jefe no puede atender a infinitos subordinados ni dominar todos los temas. Ninguna unidad alcanza sola el objetivo final: Producción puede producir, pero no vender sin Comercialización.

| Criterio | Divide según… | Ejemplo |
|---|---|---|
| **Grupo numérico** | Un tope de personas por grupo, con tareas iguales | Pelotones, comisiones de alumnos, salas de un hospital |
| **Tiempo o turnos** | Equipos que rotan | Turno mañana, tarde y noche de una fábrica o de bomberos |
| **Funciones** (básicas o derivadas) | Las funciones empresariales | Gerencias de Producción, Comercialización y RR. HH. (es el más usado) |
| **Territorio** | Zonas geográficas con un administrador | Sucursal NOA, sucursal Cuyo; zonas de venta |
| **Productos** | Los bienes o servicios | Resmas y cartulinas |
| **Clientes** | Tipos de cliente | Mayoristas y minoristas; empresas y particulares |
| **Canales** | El medio por el que se llega al cliente | Venta en tienda y venta online; medios masivos y vía pública |
| **Procesos** | Etapas, equipos o grupos de trabajo | Corte, armado y pintura |
| **Proyecto** | Un proyecto con principio y fin | Obra Ruta 9, obra Hospital |
| **Matricial** | Dos criterios a la vez (función × proyecto); doble dependencia | Ingenieros que responden a su área y al jefe de proyecto |
| **Combinada** | Distintos criterios en distintos niveles | Lo normal en una empresa grande |

### Cómo se marca en el examen

Se encierra a las **unidades hermanas** agrupadas con un recuadro **punteado**, se le pone una **letra** (A, B, C…) desde el segundo nivel, y se justifica:

> **A.** Se aplica departamentalización **por productos** a los departamentos Resmas de papel A4 y Cartulinas, **porque** la Gerencia de Producción se divide según el bien que fabrica.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Cuadernillo U3 (Rosa S.A.)', lab: 'departamentalizacion',
      enunciado: r`En Rosa S.A., el Departamento de Ventas se divide en Zona San Miguel de Tucumán y Zona Gran San Miguel de Tucumán, y cada zona en Clientes mayoristas y Clientes minoristas. ¿Qué departamentalizaciones son?`,
      pasos: [r`Las divisiones por zona: **por territorio**.`, r`Las secciones de mayoristas y minoristas: **por clientes** (una por cada zona, así que son dos recuadros: F y G).`],
      respuesta: r`E: por territorio. F y G: por clientes.`,
    },
    {
      id: 'e2', fuente: 'Cuadernillo U3',
      enunciado: r`Un hospital tiene Sala 1 y Sala 2 de cardiología, cada una con 20 camas, y además guardia de mañana, tarde y noche. ¿Qué criterios se ven?`,
      pasos: [r`Salas iguales con un tope de camas: **grupo numérico**.`, r`Guardias que rotan: **tiempo o turnos**.`],
    },
    {
      id: 'e3', fuente: 'Cuadernillo U3',
      enunciado: r`Una empresa tiene un **Asesor legal** que depende del Gerente General. Si el asesor le dice al jefe de Ventas "no firmes ese contrato", ¿el jefe debe obedecer?`,
      pasos: [r`El asesor es **staff**: aconseja, no ordena.`, r`El jefe de Ventas solo responde a su línea. Si el asesor cree que es grave, le propone al Gerente General que dé la orden.`],
      respuesta: r`No está obligado: el staff no tiene autoridad de mando.`,
    },
    {
      id: 'e4', fuente: 'Cuadernillo U3',
      enunciado: r`En una empresa, el Jefe de Seguridad e Higiene puede exigir que **todos** los departamentos (Producción, Depósito, Oficinas) cumplan sus normas de seguridad, aunque no es jefe de esas personas. ¿Qué estructura es?`,
      pasos: [r`Tiene autoridad sobre **una función** (la seguridad) que se realiza en otros departamentos, no sobre las personas.`],
      respuesta: r`Lineo-funcional.`,
    },
    {
      id: 'e5', fuente: 'Final del 21/03/2025, ejercicio 4 d',
      enunciado: r`Para EANA, proponé tres departamentalizaciones razonables y justificalas.`,
      pasos: [
        r`**Por funciones básicas** a las gerencias de Operaciones, Infraestructura, Seguridad operacional, Administración y Finanzas y RR. HH., porque cada una agrupa una gran función de la empresa.`,
        r`**Por territorio** a las regiones o aeropuertos (por ejemplo, Región Noroeste, Región Centro), porque el servicio se presta en todo el país y cada zona tiene su dotación.`,
        r`**Por turnos** a los equipos de controladores, porque el servicio funciona las 24 horas.`,
      ],
      respuesta: r`Cada una con su recuadro punteado, su letra y la frase "se aplica… a… porque…".`,
    },
  ],
  preguntas: [
    { id: 'm13-q1', p: r`El staff…`, opciones: ['ordena a la línea', 'aconseja a la línea', 'reemplaza a la gerencia', 'no aparece en el organigrama'], ok: 1, por: r`Se dibuja con línea punteada.` },
    { id: 'm13-q2', p: r`La estructura en que cada escalón conoce un solo jefe es la…`, opciones: ['funcional', 'lineal pura o militar', 'matricial', 'con comité'], ok: 1, por: r`También llamada fayoliana.` },
    { id: 'm13-q3', p: r`Turno mañana, tarde y noche es una departamentalización por…`, opciones: ['grupo numérico', 'tiempo', 'procesos', 'clientes'], ok: 1, por: r`Equipos que rotan ocupando los mismos cargos.` },
    { id: 'm13-q4', p: r`Venta en local y venta online es una departamentalización por…`, opciones: ['clientes', 'productos', 'canales', 'territorio'], ok: 2, por: r`El medio por el que se llega al cliente.` },
    { id: 'm13-q5', p: r`La departamentalización más usada es por…`, opciones: ['funciones', 'proyecto', 'grupo numérico', 'turnos'], ok: 0, por: r`Refleja la actividad funcional de la empresa.` },
    { id: 'm13-q6', p: r`Una estructura con doble dependencia (área y proyecto) es…`, opciones: ['lineal', 'matricial', 'territorial', 'por canales'], ok: 1, por: r`Combina dos criterios a la vez.` },
    { id: 'm13-q7', p: r`En el organigrama, una departamentalización se marca con…`, opciones: ['un recuadro punteado y una letra', 'un color distinto para cada criterio aplicado', 'una línea doble', 'un número romano'], ok: 0, por: r`Desde el segundo nivel, A, B, C…` },
  ],
};
