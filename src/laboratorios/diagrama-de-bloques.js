import { clasificar } from './clasificar.js';

const r = String.raw;

// Ubicá cada elemento en su parámetro; al revisar se dibuja el diagrama de bloques con lo que elegiste bien.
const PARAMS = [['entrada', 'Entrada'], ['proceso', 'Función proceso'], ['salida', 'Salida'], ['retro', 'Retroalimentación'], ['entorno', 'Entorno']];

const SISTEMAS = {
  lavarropas: {
    nombre: 'Lavarropas', fuente: 'Ejemplo del cuadernillo U1',
    items: [
      ['Ropa sucia', 'entrada'], ['Corriente eléctrica', 'entrada'], ['Agua, jabón y suavizante', 'entrada'],
      ['Tambor, motor, poleas y bandas que lavan', 'proceso'], ['Ropa limpia', 'salida'], ['Agua usada', 'salida'],
      ['Gasto de energía', 'salida'], ['El reloj que corta el lavado al cumplirse el tiempo', 'retro'], ['La red eléctrica del barrio', 'entorno'],
    ],
  },
  super: {
    nombre: 'Fresco Market (línea de cajas)', fuente: 'TP 1 de 2024',
    items: [
      ['Clientes con su compra', 'entrada'], ['Productos con código de barras', 'entrada'], ['Efectivo y tarjetas', 'entrada'],
      ['Registrar, cobrar y embolsar', 'proceso'], ['Productos vendidos', 'salida'], ['Tickets y comprobantes del POS', 'salida'],
      ['Control del cierre de caja contra el sistema', 'retro'], ['Emisoras de tarjetas (Visa, MasterCard)', 'entorno'], ['Proveedores de mercadería', 'entorno'],
    ],
  },
  panaderia: {
    nombre: 'La Panadería (medialunas)', fuente: 'Ejemplo de la cátedra',
    items: [
      ['Harina, azúcar, levadura, grasa', 'entrada'], ['Recetas y valores de configuración de las máquinas', 'entrada'], ['Trabajadores presentes', 'entrada'],
      ['Amasado, plegado, laminado, corte, cocción', 'proceso'], ['Medialunas envasadas', 'salida'], ['Residuos', 'salida'],
      ['Control del descanso de la masa (2 h a 4 °C)', 'retro'], ['Masa para reproceso de recorte', 'retro'], ['Ventas y compras', 'entorno'],
    ],
  },
};

export default {
  resumen: r`Elegí un sistema y ubicá cada elemento en su parámetro. Al revisar, se arma el **diagrama de bloques**: la frontera, las entradas a la izquierda, las salidas a la derecha, la retroalimentación que vuelve y el entorno afuera.`,
  observa: [
    r`La retroalimentación es **información sobre la salida** que vuelve para corregir; no es una entrada más.`,
    r`El entorno influye pero no se controla: queda **fuera** de la frontera.`,
  ],
  montar(m) {
    const { h } = m;
    let actual = 'lavarropas';
    const dibujar = (sis, elegidos) => {
      const de = (k) => sis.items.filter(([, p], i) => p === k && elegidos[i]).map(([t]) => t);
      const lista = (k) => h('ul', {}, de(k).map((t) => h('li', {}, t)));
      return h('div', { class: 'bloques', role: 'img', 'aria-label': `Diagrama de bloques de ${sis.nombre}` },
        h('div', { class: 'bloques__entorno' }, h('span', { class: 'bloques__rotulo' }, 'Entorno'), lista('entorno')),
        h('div', { class: 'bloques__fila' },
          h('div', { class: 'bloques__lado' }, h('span', { class: 'bloques__rotulo' }, 'Entradas'), lista('entrada')),
          h('div', { class: 'bloques__frontera' },
            h('span', { class: 'bloques__nombre' }, sis.nombre),
            h('div', { class: 'bloques__proceso' }, de('proceso').join(' · ') || 'Función proceso'),
            h('div', { class: 'bloques__retro' }, h('span', { class: 'bloques__rotulo' }, 'Retroalimentación'), lista('retro'))),
          h('div', { class: 'bloques__lado' }, h('span', { class: 'bloques__rotulo' }, 'Salidas'), lista('salida'))));
    };
    const armar = () => {
      const sis = SISTEMAS[actual];
      const diagrama = h('div', { class: 'bloques__marco' }, h('p', { class: 'lab__ayuda' }, 'Revisá tus respuestas para ver el diagrama.'));
      m.vista.replaceChildren(
        clasificar(m, {
          items: sis.items.map(([texto, ok]) => ({ texto, ok })), opciones: PARAMS, columna: 'Parámetro',
          alRevisar: () => {
            const elegidos = [...m.vista.querySelectorAll('.clasif__fila')].map((f) => f.classList.contains('es-ok'));
            diagrama.replaceChildren(dibujar(sis, elegidos));
          },
        }),
        diagrama);
      m.leer(m.dato('Fuente', sis.fuente));
    };
    m.panel.append(m.selector({ etiqueta: 'Sistema', opciones: Object.entries(SISTEMAS).map(([k, s]) => [k, s.nombre]), valor: actual, alCambiar: (v) => { actual = v; armar(); } }));
    armar();
  },
};
