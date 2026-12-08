// Cuentas de economía y Gantt contra los ejemplos resueltos del material.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { equilibrio, resultado, unidadesParaGanar, productividad, porHoraHombre, eficiencia } from '../src/economia/economia.js';
import { planificar, diaHabil, fechas } from '../src/planificacion/gantt.js';
import { TP2_GANTT } from '../src/planificacion/proyectos.js';

test('punto de equilibrio: bolsas, zapatillas y juguete Z', () => {
  assert.deepEqual(equilibrio({ cf: 3500, p: 40, cv: 26 }), { mc: 14, q: 250, v: 10000 });
  assert.equal(resultado({ cf: 3500, p: 40, cv: 26 }, 800).ganancia, 7700);
  assert.equal(equilibrio({ cf: 1e6, p: 50, cv: 30 }).q, 50000);
  assert.equal(unidadesParaGanar({ cf: 1e6, p: 50, cv: 30 }, 5e5), 75000);
  assert.deepEqual(equilibrio({ cf: 35000, p: 4000, cv: 2600 }), { mc: 1400, q: 25, v: 100000 });
  assert.equal(equilibrio({ cf: 100, p: 10, cv: 10 }), null);
});

test('productividad: compañía X, calculadoras, Juguetes del Norte y eficiencia', () => {
  const x = productividad(1000, { manoDeObra: 300, materiales: 200, capital: 300, energia: 100, otros: 50 });
  assert.equal(x.parciales.energia, 10);
  assert.equal(x.factorTotal.toFixed(2), '1.67');
  assert.equal(x.total.toFixed(2), '1.05');
  assert.equal(porHoraHombre(10000, 50, 8, 25), 1);
  assert.equal(porHoraHombre(12000, 60, 8, 25), 1);
  assert.equal(porHoraHombre(320000, 40, 8, 20), 50);
  assert.equal(porHoraHombre(400000, 50, 8, 20), 50);
  assert.equal(eficiencia(120, 180).toFixed(4), '0.6667');
});

test('Gantt del TP 2: camino crítico de 176 días hábiles', () => {
  const g = planificar(TP2_GANTT.tareas);
  assert.equal(g.duracion, 176);
  assert.deepEqual(g.critico, ['T1', 'T2', 'T5', 'T6', 'T8', 'T9']);
  const t3 = g.tareas.find((t) => t.id === 'T3');
  assert.equal(t3.holgura, 1);
  const inicio = new Date(2024, 4, 24);
  assert.equal(diaHabil(inicio, 0).getDate(), 24);
  assert.equal(diaHabil(inicio, 1).getDay(), 1, 'el viernes sigue el lunes');
  const t1 = fechas(g.tareas[0], inicio);
  assert.equal(t1.fin.toDateString(), new Date(2024, 5, 13).toDateString());
});

test('Gantt rechaza ciclos y precedentes inexistentes', () => {
  assert.throws(() => planificar([{ id: 'A', dur: 1, prev: ['B'] }, { id: 'B', dur: 1, prev: ['A'] }]), /ciclo/);
  assert.throws(() => planificar([{ id: 'A', dur: 1, prev: ['Z'] }]), /no existe/);
});
