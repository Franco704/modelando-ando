// Motor de tokens de BPMN, sin DOM (se prueba con node --test).
// Un proceso = { titulo, carriles: [nombre], nodos: [{ id, tipo, carril, col, texto }], flujos: [[de, a, etiqueta?]] }
// tipos: inicio, fin, intermedio, tarea, subproceso, xor, and, datos. Los datos se unen con
// asociaciones: [[tarea, datos]], que no llevan token.
// Semántica (la de la Guía de Referencia BPMN): xor que divide = una sola salida; and que divide = todas;
// and que une = espera un token por cada entrada; xor que une = deja pasar cada token que llega.

export const salidas = (p, id) => p.flujos.filter(([de]) => de === id);
export const entradas = (p, id) => p.flujos.filter(([, a]) => a === id);
export const nodo = (p, id) => p.nodos.find((n) => n.id === id);

export function iniciar(p) {
  const inicios = p.nodos.filter((n) => n.tipo === 'inicio').map((n) => n.id);
  if (!inicios.length) throw new Error(`${p.titulo}: no tiene evento de inicio`);
  return { tokens: inicios, espera: {}, recorridos: [], terminado: false, paso: 0 };
}

// Lo que pide decisión en este paso: los xor que dividen con un token encima.
export const decisiones = (p, e) => e.tokens.filter((id) => nodo(p, id).tipo === 'xor' && salidas(p, id).length > 1);

// Avanza todos los tokens un salto. elegir(idXor) -> índice de la salida (por defecto, la primera).
export function avanzar(p, e, elegir = () => 0) {
  if (e.terminado) return e;
  const tokens = [], espera = { ...e.espera }, recorridos = [...e.recorridos];
  for (const id of e.tokens) {
    const n = nodo(p, id), sal = salidas(p, id);
    if (n.tipo === 'fin' || !sal.length) continue; // el token se consume
    let destinos;
    if (n.tipo === 'xor' && sal.length > 1) {
      const k = elegir(id, sal);
      if (!(k >= 0 && k < sal.length)) throw new Error(`salida ${k} inválida en ${id}`);
      destinos = [sal[k]];
    } else destinos = n.tipo === 'and' || n.tipo === 'inicio' || sal.length === 1 ? sal : [sal[0]];
    for (const f of destinos) {
      recorridos.push(`${f[0]}>${f[1]}`);
      const dest = nodo(p, f[1]);
      const nEnt = entradas(p, f[1]).length;
      if (dest.tipo === 'and' && nEnt > 1) {
        espera[f[1]] = (espera[f[1]] || 0) + 1;
        if (espera[f[1]] === nEnt) { delete espera[f[1]]; tokens.push(f[1]); }
      } else tokens.push(f[1]);
    }
  }
  const unicos = [...new Set(tokens)];
  return { tokens: unicos, espera, recorridos, paso: e.paso + 1, terminado: !unicos.length && !Object.keys(espera).length };
}

// Recorre el proceso entero con una política de elección; corta en maxPasos para no colgarse con un ciclo.
export function ejecutar(p, elegir = () => 0, maxPasos = 200) {
  let e = iniciar(p);
  const visitados = [e.tokens];
  while (!e.terminado && e.paso < maxPasos) {
    e = avanzar(p, e, elegir);
    visitados.push(e.tokens);
  }
  return { estado: e, visitados };
}

// Chequeos de buena forma que la cátedra pide en el examen: inicio y fin, todo conectado, los xor rotulados.
export function validar(p) {
  const errores = [];
  const ids = new Set(p.nodos.map((n) => n.id));
  if (!p.nodos.some((n) => n.tipo === 'inicio')) errores.push('Falta el evento de inicio.');
  if (!p.nodos.some((n) => n.tipo === 'fin')) errores.push('Falta el evento de fin.');
  for (const [de, a] of p.flujos) if (!ids.has(de) || !ids.has(a)) errores.push(`Flujo ${de} → ${a} a un nodo que no existe.`);
  for (const n of p.nodos) {
    if (n.tipo === 'datos') { if (!(p.asociaciones || []).some((x) => x.includes(n.id))) errores.push(`«${n.texto}» no está asociado a ninguna tarea.`); continue; }
    if (n.tipo !== 'inicio' && !entradas(p, n.id).length) errores.push(`«${n.texto || n.id}» no tiene flujo de entrada.`);
    if (n.tipo !== 'fin' && !salidas(p, n.id).length) errores.push(`«${n.texto || n.id}» no tiene flujo de salida.`);
    if (n.tipo === 'xor' && salidas(p, n.id).length > 1 && salidas(p, n.id).some((f) => !f[2])) errores.push(`Las salidas de «${n.texto || n.id}» tienen que tener rótulo.`);
    if (n.carril == null || n.carril >= p.carriles.length) errores.push(`«${n.texto || n.id}» está fuera de los carriles.`);
  }
  return errores;
}
