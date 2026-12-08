// Catálogo de procesos modelados en BPMN. Cada uno sale de un enunciado del material (final, TP o cuadernillo).
// col = columna del lienzo (de izquierda a derecha); carril = índice en carriles.
const n = (id, tipo, carril, col, texto = '') => ({ id, tipo, carril, col, texto });

export const PROCESOS = {
  // Final del 21/03/2025, ejercicio 5
  'espacio-aereo': {
    titulo: 'Afectación del espacio aéreo (EANA)',
    fuente: 'Final del 21/03/2025, ejercicio 5',
    resumen: 'Un usuario pide operar en el espacio aéreo; EANA revisa la documentación, evalúa la seguridad y comunica la decisión.',
    carriles: ['Solicitante', 'Área de evaluación', 'Área responsable', 'Personal operativo'],
    nodos: [
      n('i', 'inicio', 0, 0, 'Necesita operar'),
      n('t1', 'tarea', 0, 1, 'Enviar solicitud'),
      n('t2', 'tarea', 1, 2, 'Recibir y revisar documentación'),
      n('g1', 'xor', 1, 3, '¿Completa y correcta?'),
      n('t3', 'tarea', 0, 3, 'Corregir y reenviar'),
      n('t4', 'tarea', 2, 4, 'Analizar requisitos de seguridad'),
      n('g2', 'xor', 2, 5, '¿Cumple?'),
      n('t5', 'tarea', 3, 6, 'Coordinar y autorizar la operación'),
      n('t6', 'tarea', 2, 6, 'Rechazar e indicar qué corregir'),
      n('g3', 'xor', 2, 7, ''),
      n('t7', 'tarea', 1, 8, 'Comunicar la decisión'),
      n('f', 'fin', 0, 9, 'Decisión recibida'),
      n('d1', 'datos', 1, 1, 'Solicitud'),
    ],
    flujos: [
      ['i', 't1'], ['t1', 't2'], ['t2', 'g1'], ['g1', 't4', 'Sí'], ['g1', 't3', 'No'], ['t3', 't2'],
      ['t4', 'g2'], ['g2', 't5', 'Sí'], ['g2', 't6', 'No'], ['t5', 'g3'], ['t6', 'g3'], ['g3', 't7'], ['t7', 'f'],
    ],
    asociaciones: [['t1', 'd1']],
  },

  // TP1 2024, caso 1: cobro en la línea de cajas de Fresco Market
  'cobro-en-caja': {
    titulo: 'Cobro en la caja (Fresco Market)',
    fuente: 'TP 1 de 2024, caso 1',
    resumen: 'El cajero registra los productos y cobra en efectivo (con 10 % de descuento) o con tarjeta por el POS.',
    carriles: ['Cliente', 'Cajero', 'POS / emisor'],
    nodos: [
      n('i', 'inicio', 0, 0, 'Llega a la caja'),
      n('t1', 'tarea', 1, 1, 'Registrar productos'),
      n('t2', 'tarea', 1, 2, 'Informar total y medio de pago'),
      n('g1', 'xor', 0, 3, '¿Cómo paga?'),
      n('t3', 'tarea', 1, 4, 'Aplicar 10 % y cobrar'),
      n('t4', 'tarea', 2, 4, 'Verificar saldo o límite'),
      n('g2', 'xor', 2, 5, '¿Autoriza?'),
      n('t5', 'tarea', 1, 6, 'Cargar cuotas y emitir 3 tickets'),
      n('g3', 'xor', 1, 7, ''),
      n('t6', 'tarea', 1, 8, 'Entregar ticket y embolsar'),
      n('f', 'fin', 0, 9, 'Compra pagada'),
      n('f2', 'fin', 2, 6, 'Pago rechazado'),
    ],
    flujos: [
      ['i', 't1'], ['t1', 't2'], ['t2', 'g1'], ['g1', 't3', 'Efectivo'], ['g1', 't4', 'Tarjeta'],
      ['t4', 'g2'], ['g2', 't5', 'Sí'], ['g2', 'f2', 'No'], ['t3', 'g3'], ['t5', 'g3'], ['g3', 't6'], ['t6', 'f'],
    ],
  },

  // Ejemplo de compuerta paralela: el depósito arma el pedido mientras administración factura
  'pedido-mayorista': {
    titulo: 'Pedido de un cliente mayorista',
    fuente: 'Ejemplo de la guía',
    resumen: 'Después de aprobar el crédito, armar el pedido y facturar se hacen en paralelo; se despacha cuando las dos terminaron.',
    carriles: ['Ventas', 'Depósito', 'Administración'],
    nodos: [
      n('i', 'inicio', 0, 0, 'Llega el pedido'),
      n('t1', 'tarea', 0, 1, 'Cargar pedido'),
      n('t2', 'tarea', 2, 2, 'Controlar crédito'),
      n('g1', 'xor', 2, 3, '¿Crédito OK?'),
      n('f2', 'fin', 0, 4, 'Pedido rechazado'),
      n('p1', 'and', 2, 4, ''),
      n('t3', 'tarea', 1, 5, 'Armar pedido'),
      n('t4', 'tarea', 2, 5, 'Emitir factura'),
      n('p2', 'and', 1, 6, ''),
      n('t5', 'tarea', 1, 7, 'Despachar'),
      n('f', 'fin', 1, 8, 'Pedido entregado'),
    ],
    flujos: [
      ['i', 't1'], ['t1', 't2'], ['t2', 'g1'], ['g1', 'p1', 'Sí'], ['g1', 'f2', 'No'],
      ['p1', 't3'], ['p1', 't4'], ['t3', 'p2'], ['t4', 'p2'], ['p2', 't5'], ['t5', 'f'],
    ],
  },

  // Hammer y Champy: el caso IBM Credit. Antes, cada especialista hacía su parte en serie (un pase por carril)
  'ibm-credit-antes': {
    titulo: 'IBM Credit antes de la reingeniería',
    fuente: 'Hammer y Champy, Reingeniería, cap. 2',
    resumen: 'La solicitud pasaba por cinco oficinas en serie: tardaba seis días en promedio (hasta dos semanas), aunque el trabajo real llevaba noventa minutos.',
    carriles: ['Vendedor', 'Recepción', 'Crédito', 'Prácticas comerciales', 'Fijación de precio', 'Oficina'],
    nodos: [
      n('i', 'inicio', 0, 0, 'Pide financiación'),
      n('t1', 'tarea', 1, 1, 'Anotar la solicitud'),
      n('t2', 'tarea', 2, 2, 'Verificar el crédito'),
      n('t3', 'tarea', 3, 3, 'Modificar el contrato'),
      n('t4', 'tarea', 4, 4, 'Fijar la tasa'),
      n('t5', 'tarea', 5, 5, 'Armar la carta de cotización'),
      n('f', 'fin', 0, 6, 'Cotización recibida'),
    ],
    flujos: [['i', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 't4'], ['t4', 't5'], ['t5', 'f']],
  },
  'ibm-credit-despues': {
    titulo: 'IBM Credit después de la reingeniería',
    fuente: 'Hammer y Champy, Reingeniería, cap. 2',
    resumen: 'Un solo generalista (el estructurador del negocio) procesa la solicitud de punta a punta y consulta a un especialista solo en los casos difíciles: el ciclo bajó de siete días a cuatro horas y se despacharon cien veces más negocios.',
    carriles: ['Vendedor', 'Estructurador', 'Especialistas'],
    nodos: [
      n('i', 'inicio', 0, 0, 'Cliente pide financiación'),
      n('t1', 'tarea', 1, 1, 'Procesar la solicitud completa'),
      n('g1', 'xor', 1, 2, '¿Caso difícil?'),
      n('t2', 'tarea', 2, 3, 'Asesorar'),
      n('g2', 'xor', 1, 4, ''),
      n('t3', 'tarea', 0, 5, 'Entregar cotización'),
      n('f', 'fin', 0, 6, 'Cliente informado'),
    ],
    flujos: [['i', 't1'], ['t1', 'g1'], ['g1', 'g2', 'No'], ['g1', 't2', 'Sí'], ['t2', 'g2'], ['g2', 't3'], ['t3', 'f']],
  },
};
