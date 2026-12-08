// Diagrama de Gantt con precedencias: fechas en días hábiles (lunes a viernes) y camino crítico.
// shortcut: no descuenta feriados; si un TP los pide, pasar una lista y saltearlos en sumarHabiles.

// tareas: [{ id, nombre, dur, prev: [ids] }] en cualquier orden. Días contados desde 0.
export function planificar(tareas) {
  const porId = new Map(tareas.map((t) => [t.id, t]));
  for (const t of tareas) for (const p of t.prev) if (!porId.has(p)) throw new Error(`${t.id}: precedente ${p} no existe`);
  const orden = [];
  const estado = new Map();
  const visitar = (t) => {
    if (estado.get(t.id) === 2) return;
    if (estado.get(t.id) === 1) throw new Error(`ciclo en ${t.id}`);
    estado.set(t.id, 1);
    t.prev.forEach((p) => visitar(porId.get(p)));
    estado.set(t.id, 2);
    orden.push(t);
  };
  tareas.forEach(visitar);

  const r = new Map();
  for (const t of orden) {
    const inicio = Math.max(0, ...t.prev.map((p) => r.get(p).fin));
    r.set(t.id, { ...t, inicio, fin: inicio + t.dur });
  }
  const duracion = Math.max(0, ...[...r.values()].map((x) => x.fin));
  for (const t of [...orden].reverse()) {
    const sig = tareas.filter((s) => s.prev.includes(t.id));
    const finTardio = Math.min(duracion, ...sig.map((s) => r.get(s.id).inicioTardio));
    const x = r.get(t.id);
    x.inicioTardio = finTardio - t.dur;
    x.holgura = x.inicioTardio - x.inicio;
    x.critica = x.holgura === 0;
  }
  return { tareas: tareas.map((t) => r.get(t.id)), duracion, critico: orden.filter((t) => r.get(t.id).critica).map((t) => t.id) };
}

const habil = (f) => f.getDay() !== 0 && f.getDay() !== 6;

// Fecha del día hábil número n (0 = el primer día hábil desde `desde`, inclusive).
export function diaHabil(desde, n) {
  const f = new Date(desde);
  while (!habil(f)) f.setDate(f.getDate() + 1);
  for (let k = 0; k < n; ) { f.setDate(f.getDate() + 1); if (habil(f)) k++; }
  return f;
}

// Fechas de inicio y de fin (último día trabajado) de cada tarea.
export const fechas = (t, desde) => ({ inicio: diaHabil(desde, t.inicio), fin: diaHabil(desde, t.fin - 1) });
