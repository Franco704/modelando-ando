const r = String.raw;

export default {
  intro: r`¿Cuántas unidades hay que vender para no perder plata? El **punto de equilibrio** responde eso y aparece en el TP 2. Antes de calcularlo hay que separar los costos en fijos y variables. Este módulo arma las fórmulas del cuadernillo con sus dos ejemplos (las bolsas y las zapatillas).`,
  teoria: [
    {
      id: 'costos', titulo: 'Desembolso, gasto y costo',
      texto: r`- **Desembolso**: salida de dinero por cualquier concepto.
- **Gasto**: hecho económico que ocasiona un desembolso (al contado o con deuda).
- **Costo**: el equivalente monetario de los insumos y gastos para producir un bien o servicio en un período.

### Los dos sistemas de costeo

| Costeo variable | Costeo tradicional |
|---|---|
| **Costos variables** (CV): "de hacer el producto"; cambian con la cantidad (materia prima, comisiones, salario por hora) | Materia prima directa (MPD) |
| **Costos fijos** (CF): "de estar en el negocio"; no cambian con la cantidad (alquiler, seguros, depreciación) | + Mano de obra directa (MOD) |
| | + Gastos indirectos de fabricación (GIF, que hay que prorratear) |
| | = Costo total; + ganancia = precio de venta |

Según el área, los costos son **de producción** (desde que la materia prima sale del almacén hasta el producto terminado), **de administración** y **de comercialización** (desde que el producto está terminado hasta que se convierte en dinero por la venta).`,
    },
    {
      id: 'formulas', titulo: 'Las fórmulas',
      texto: r`~~~
Ventas                  V  = p × Q
Costo total             CT = CF + CV = CF + cv × Q
Ganancia                G  = V − CT = MC − CF
Margen de contribución  mc = p − cv          (por unidad)
                        MC = V − CV = mc × Q (total)
~~~

El **punto de equilibrio** (también punto muerto o *break even*) es el volumen de ventas donde los ingresos igualan a los costos: no hay ganancia ni pérdida (~V = CT~, ~G = 0~, ~MC = CF~).

~~~
En unidades:  Qo = CF / (p − cv) = CF / mc
En pesos:     Vo = CF / (1 − cv/p)  = Qo × p
Para ganar G: Q  = (G + CF) / mc
~~~

> El margen de contribución unitario es lo que **cada unidad** aporta para pagar los costos fijos. Cuando esos aportes suman CF, se llegó al equilibrio; de ahí en adelante, cada mc es ganancia.

Para mejorar la ganancia: bajar CF sin perder capacidad, bajar cv sin perder calidad, subir p sin perder mercado o subir Q sin agregar CF.`,
    },
    {
      id: 'pasos', titulo: 'Los pasos del cuadernillo',
      texto: r`1. **Definir los costos** (en un negocio chico conviene incluir todos los desembolsos).
2. **Clasificarlos** en fijos y variables.
3. Hallar el **costo variable unitario**: ~cvu = CV / Q~.
4. **Aplicar la fórmula**: ~p × Q − cvu × Q − CF = 0~.
5. **Comprobar** con un estado de resultados (ventas − CV − CF = 0).
6. **Analizar**: desde qué cantidad hay ganancia, cuánto vender para una utilidad, conviene cambiar una comisión (variable) por un sueldo (fijo).

~~~
Bolsas: p = 40, cvu = 24 + 2 (comisión) = 26, CF = 3.500
40Q − 26Q − 3.500 = 0   →   14Q = 3.500   →   Qo = 250 bolsas, Vo = $10.000

Comprobación:  ventas 40 × 250 = 10.000
             − CV    26 × 250 =  6.500
             − CF              =  3.500
               utilidad        =      0
~~~`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Cuadernillo U2, ejemplo 1', lab: 'punto-de-equilibrio',
      enunciado: r`Bolsas a $40, costo de cada una $24, comisión de venta $2, gastos fijos $3.500. ¿Utilidad si se venden 800 bolsas?`,
      pasos: [r`Ventas: ~40 × 800 = 32.000~.`, r`CV: ~26 × 800 = 20.800~.`, r`Utilidad: ~32.000 − 20.800 − 3.500 = 7.700~.`],
      respuesta: r`$7.700. A partir de la bolsa 251 hay ganancia.`,
    },
    {
      id: 'e2', fuente: 'Cuadernillo U2, ejemplo 2', lab: 'punto-de-equilibrio',
      enunciado: r`Zapatillas: CF $1.000.000, cv $30, p $50. Hallá el punto de equilibrio y las unidades para ganar $500.000.`,
      pasos: [
        r`~mc = 50 − 30 = 20~.`,
        r`~Qo = 1.000.000 / 20 = 50.000~ unidades. Verificación: ~CT = 1.000.000 + 30 × 50.000 = 2.500.000 = 50 × 50.000~.`,
        r`~Q = (500.000 + 1.000.000) / 20 = 75.000~ unidades.`,
      ],
      respuesta: r`50.000 pares para no perder; 75.000 para ganar $500.000.`,
    },
    {
      id: 'e3', fuente: 'TP 2 de 2024', lab: 'punto-de-equilibrio',
      enunciado: r`Juguetes del Norte lanza el juguete Z: costo unitario $2.400, comisión por venta $200, costos fijos $35.000, precio $4.000. Punto de equilibrio en unidades y en pesos.`,
      pasos: [r`~cv = 2.400 + 200 = 2.600~; ~mc = 4.000 − 2.600 = 1.400~.`, r`~Qo = 35.000 / 1.400 = 25~ unidades.`, r`~Vo = 25 × 4.000 = 100.000~.`],
      respuesta: r`25 juguetes, $100.000.`,
    },
    {
      id: 'e4', fuente: 'Cuadernillo U2',
      enunciado: r`Con los datos de las zapatillas y ventas de 56.000 pares, calculá el margen de contribución total y la ganancia.`,
      pasos: [r`~MC = mc × Q = 20 × 56.000 = 1.120.000~ (o ~V − CV = 2.800.000 − 1.680.000~).`, r`~G = MC − CF = 1.120.000 − 1.000.000 = 120.000~.`],
      respuesta: r`MC = $1.120.000; ganancia = $120.000.`,
    },
    {
      id: 'e5', fuente: 'Cuadernillo U2',
      enunciado: r`En las bolsas, ¿qué pasa con el punto de equilibrio si se elimina la comisión de $2 y en su lugar se paga un sueldo fijo de $700 al vendedor?`,
      pasos: [r`Nuevo cv = 24; mc = 16. Nuevo CF = 4.200.`, r`~Qo = 4.200 / 16 = 262,5~ → 263 bolsas.`, r`Sube el equilibrio, pero con 800 bolsas la utilidad es ~16 × 800 − 4.200 = 8.600~, más que antes (7.700).`],
      respuesta: r`Conviene el sueldo fijo si se esperan ventas altas: el punto donde las dos opciones dan igual es ~700 / 2 = 350~ bolsas.`,
    },
  ],
  preguntas: [
    { id: 'm10-q1', p: r`En el punto de equilibrio…`, opciones: ['la ganancia es máxima porque se vende toda la producción', 'los ingresos igualan a los costos totales', 'los costos fijos son cero', 'el precio es igual al costo variable'], ok: 1, por: r`No hay ganancia ni pérdida.` },
    { id: 'm10-q2', p: r`El margen de contribución unitario es…`, opciones: ['p − cv', 'p − CF', 'V − CT', 'CF / Q'], ok: 0, por: r`Lo que cada unidad aporta para cubrir los costos fijos.` },
    { id: 'm10-q3', p: r`El alquiler del local es un costo…`, opciones: ['variable', 'fijo', 'de materia prima', 'directo'], ok: 1, por: r`No cambia con la cantidad producida.` },
    { id: 'm10-q4', p: r`Si CF = 10.000, p = 30 y cv = 20, el punto de equilibrio es…`, opciones: ['500 unidades', '1.000 unidades', '333 unidades', '10.000 unidades'], ok: 1, por: r`10.000 / (30 − 20) = 1.000.` },
    { id: 'm10-q5', p: r`¿Cuál NO es un elemento del costeo tradicional?`, opciones: ['Materia prima directa', 'Mano de obra directa', 'Gastos indirectos de fabricación', 'Margen de contribución'], ok: 3, por: r`El margen de contribución es del costeo variable.` },
    { id: 'm10-q6', p: r`Para ganar G, las unidades a vender son…`, opciones: ['G / mc', '(G + CF) / mc', 'CF / mc', '(G − CF) / p'], ok: 1, por: r`Hay que cubrir los fijos y además ganar G.` },
    { id: 'm10-q7', p: r`Una comisión por venta es un costo…`, opciones: ['fijo', 'variable', 'de administración', 'indirecto'], ok: 1, por: r`Se paga por cada unidad vendida.` },
  ],
};
