import { barajar } from './indice.js';

// Tocá los pasos en orden. Cada error descuenta; cada secuencia completa suma.
const SECUENCIAS = [
  ['Metodología sistémica (Levaggi)', ['Definir el objetivo de análisis', 'Fijar la frontera del sistema', 'Describir los parámetros y el entorno', 'Efectuar representaciones (diagrama de bloques)', 'Definir el objetivo del sistema y la función criterio']],
  ['Afectación del espacio aéreo (EANA)', ['Enviar la solicitud', 'Recibir y revisar la documentación', 'Analizar los requisitos de seguridad', 'Coordinar con el personal operativo', 'Comunicar la decisión']],
  ['Funciones de Fayol', ['Planear', 'Organizar', 'Coordinar', 'Dirigir', 'Controlar']],
  ['Punto de equilibrio (pasos del cuadernillo)', ['Definir los costos', 'Clasificarlos en fijos y variables', 'Hallar el costo variable unitario', 'Aplicar la fórmula', 'Comprobar con el estado de resultados', 'Analizar el resultado']],
  ['IBM Credit antes de la reingeniería', ['Anotar la solicitud', 'Verificar el crédito', 'Modificar el contrato', 'Fijar la tasa de interés', 'Armar la carta de cotización']],
  ['Procedimiento de transporte (cuadernillo U2)', ['Tomar la orden de transporte', 'Ubicar los productos terminados', 'Embalar la mercadería', 'Determinar la ruta', 'Llevar el pedido al camión', 'Firmar la orden de salida']],
  ['Retroalimentación', ['Medir la salida', 'Comparar con la meta', 'Informar el desvío', 'Corregir la entrada o el proceso']],
  ['Cobro en la caja', ['Registrar los productos', 'Informar el total', 'Elegir la forma de pago', 'Cobrar', 'Entregar el ticket y embolsar']],
];

export default {
  montar(j) {
    const { h } = j;
    const orden = barajar(SECUENCIAS);
    let k = 0, puntos = 0, errores = 0, siguiente = 0;
    const titulo = h('p', { class: 'juego__consigna' }), lista = h('div', { class: 'juego__opciones juego__opciones--lista' });
    const estado = h('p', { class: 'juego__reloj', 'aria-live': 'polite' });
    const hechos = h('ol', { class: 'juego__orden' });
    const ronda = () => {
      if (k === orden.length) { j.terminar(puntos, `Ordenaste ${orden.length} secuencias con ${errores} ${errores === 1 ? 'error' : 'errores'}.`); return; }
      const [nombre, pasos] = orden[k];
      siguiente = 0;
      titulo.textContent = nombre;
      hechos.replaceChildren();
      lista.replaceChildren(...barajar(pasos.map((p, i) => [p, i])).map(([p, i]) => {
        const b = h('button', { type: 'button', class: 'juego__opcion' }, p);
        b.addEventListener('click', () => {
          if (i === siguiente) { b.disabled = true; b.classList.add('es-ok'); hechos.append(h('li', {}, p)); siguiente++; if (siguiente === pasos.length) { puntos += 10; k++; setTimeout(ronda, 700); } }
          else { errores++; puntos = Math.max(0, puntos - 2); b.classList.add('es-err'); setTimeout(() => b.classList.remove('es-err'), 500); }
          estado.textContent = `Secuencia ${Math.min(k + 1, orden.length)} de ${orden.length} · ${puntos} puntos`;
        });
        return b;
      }));
      estado.textContent = `Secuencia ${k + 1} de ${orden.length} · ${puntos} puntos`;
    };
    j.area.append(h('div', { class: 'juego__tarjeta' }, estado, h('p', { class: 'lab__pista' }, 'Tocá los pasos en orden.'), titulo, hechos), lista);
    ronda();
  },
};
