import { barajar } from './indice.js';
import { relampago } from './relampago.js';

// Figuras dibujadas en un lienzo de 160 × 100 con las clases del diagrama BPMN.
const FIG = {
  inicio: ['<circle cx="80" cy="50" r="24" class="sim sim--fino"/>', 'Borde fino: donde arranca el proceso.'],
  intermedio: ['<circle cx="80" cy="50" r="24" class="sim"/><circle cx="80" cy="50" r="19" class="sim"/>', 'Borde doble: algo que pasa en el medio.'],
  fin: ['<circle cx="80" cy="50" r="24" class="sim sim--grueso"/>', 'Borde grueso: donde termina un camino.'],
  temporizador: ['<circle cx="80" cy="50" r="24" class="sim"/><circle cx="80" cy="50" r="19" class="sim"/><circle cx="80" cy="50" r="12" class="sim"/><path d="M80 42V50L86 54" class="sim"/>', 'Evento intermedio con un reloj: esperar un plazo.'],
  tarea: ['<rect x="30" y="22" width="100" height="56" rx="10" class="sim"/>', 'Rectángulo redondeado sin marca: trabajo atómico.'],
  subproceso: ['<rect x="30" y="22" width="100" height="56" rx="10" class="sim"/><rect x="73" y="62" width="14" height="14" class="sim"/><path d="M80 65V73M76 69H84" class="sim"/>', 'El + abajo: se abre en otro diagrama.'],
  xor: ['<path d="M80 18L112 50L80 82L48 50Z" class="sim"/><path d="M70 40L90 60M90 40L70 60" class="sim sim--grueso"/>', 'Rombo con X: sigue un solo camino.'],
  and: ['<path d="M80 18L112 50L80 82L48 50Z" class="sim"/><path d="M80 36V64M66 50H94" class="sim sim--grueso"/>', 'Rombo con +: todos los caminos a la vez.'],
  or: ['<path d="M80 18L112 50L80 82L48 50Z" class="sim"/><circle cx="80" cy="50" r="12" class="sim sim--grueso"/>', 'Rombo con círculo: uno o más caminos.'],
  secuencia: ['<path d="M20 50H130" class="sim"/><path d="M130 43L142 50L130 57Z" class="sim sim--lleno"/>', 'Línea continua con flecha llena: el orden dentro de un pool.'],
  mensaje: ['<circle cx="22" cy="50" r="5" class="sim"/><path d="M27 50H128" class="sim sim--rayas"/><path d="M128 43L140 50L128 57Z" class="sim"/>', 'Línea discontinua con flecha vacía: entre pools.'],
  asociacion: ['<path d="M20 50H140" class="sim sim--puntos"/>', 'Línea punteada: une un artefacto con el flujo.'],
  datos: ['<path d="M60 18H92L104 30V82H60Z M92 18V30H104" class="sim"/>', 'Hoja con la esquina doblada: un documento o dato.'],
  pool: ['<rect x="8" y="14" width="144" height="72" class="sim"/><path d="M28 14V86M28 50H152" class="sim"/>', 'Un participante con sus carriles.'],
};
const NOMBRES = { inicio: 'Evento de inicio', intermedio: 'Evento intermedio', fin: 'Evento de fin', temporizador: 'Temporizador', tarea: 'Tarea', subproceso: 'Subproceso', xor: 'Gateway exclusivo', and: 'Gateway paralelo', or: 'Gateway inclusivo', secuencia: 'Flujo de secuencia', mensaje: 'Flujo de mensaje', asociacion: 'Asociación', datos: 'Objeto de datos', pool: 'Pool con carriles' };

export default {
  montar(j) {
    const dibujo = (k) => {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('viewBox', '0 0 160 100');
      s.setAttribute('class', 'juego__simbolo');
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', 'Símbolo BPMN');
      s.innerHTML = FIG[k][0];
      return s;
    };
    const banco = barajar([...Object.keys(FIG), ...Object.keys(FIG)]).map((k) => ({ consigna: () => dibujo(k), ok: k, por: FIG[k][1] }));
    return relampago(j, { banco, opciones: Object.entries(NOMBRES), pregunta: '¿Qué elemento de BPMN es?', unidad: 'símbolos' });
  },
};
