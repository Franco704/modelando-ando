// Motor de tokens BPMN y procesos del catálogo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROCESOS } from '../src/procesos/indice.js';
import { iniciar, avanzar, decisiones, ejecutar, validar, salidas } from '../src/procesos/motor.js';
import { ruta, renglones } from '../src/graficos/bpmn.js';

test('todos los procesos del catálogo están bien formados', () => {
  for (const [id, p] of Object.entries(PROCESOS)) assert.deepEqual(validar(p), [], id);
});

test('cada proceso termina por la primera salida de cada xor', () => {
  for (const [id, p] of Object.entries(PROCESOS)) {
    const { estado } = ejecutar(p, (x, sal) => sal.findIndex((f) => !/^(no|rechaz)/i.test(f[2] || '')) >= 0 ? sal.findIndex((f) => !/^(no|rechaz)/i.test(f[2] || '')) : 0);
    assert.ok(estado.terminado, `${id} no termina`);
  }
});

test('espacio aéreo: el rechazo y la aprobación llegan al fin pasando por comunicar', () => {
  const p = PROCESOS['espacio-aereo'];
  for (const elegirNo of [false, true]) {
    const { estado } = ejecutar(p, (id, sal) => (id === 'g2' && elegirNo ? sal.findIndex((f) => f[2] === 'No') : sal.findIndex((f) => f[2] !== 'No')));
    assert.ok(estado.terminado);
    assert.ok(estado.recorridos.includes('t7>f'));
  }
});

test('el and que une espera a todos los tokens', () => {
  const p = { titulo: 't', carriles: ['a'], nodos: [
    { id: 'i', tipo: 'inicio', carril: 0, col: 0 }, { id: 's', tipo: 'and', carril: 0, col: 1 },
    { id: 'a', tipo: 'tarea', carril: 0, col: 2 }, { id: 'b', tipo: 'tarea', carril: 0, col: 2 }, { id: 'c', tipo: 'tarea', carril: 0, col: 3 },
    { id: 'u', tipo: 'and', carril: 0, col: 4 }, { id: 'f', tipo: 'fin', carril: 0, col: 5 }],
  flujos: [['i', 's'], ['s', 'a'], ['s', 'b'], ['a', 'u'], ['b', 'c'], ['c', 'u'], ['u', 'f']] };
  let e = iniciar(p);
  e = avanzar(p, e); e = avanzar(p, e);
  assert.deepEqual(e.tokens.sort(), ['a', 'b']);
  e = avanzar(p, e);
  assert.deepEqual(e.tokens, ['c']);
  assert.equal(e.espera.u, 1);
  e = avanzar(p, e);
  assert.deepEqual(e.tokens, ['u']);
  assert.ok(ejecutar(p).estado.terminado);
});

test('decisiones pendientes y validación de errores', () => {
  const p = PROCESOS['cobro-en-caja'];
  let e = iniciar(p);
  while (!decisiones(p, e).length && !e.terminado) e = avanzar(p, e);
  assert.equal(decisiones(p, e).length, 1);
  assert.ok(salidas(p, decisiones(p, e)[0]).length > 1);
  const roto = { titulo: 'x', carriles: ['a'], nodos: [{ id: 't', tipo: 'tarea', carril: 0, col: 0, texto: 'T' }, { id: 'g', tipo: 'xor', carril: 3, col: 1 }], flujos: [['t', 'g'], ['g', 't'], ['g', 'z']] };
  const err = validar(roto);
  assert.ok(err.some((x) => /inicio/.test(x)) && err.some((x) => /fin/.test(x)) && err.some((x) => /no existe/.test(x)) && err.some((x) => /rótulo/.test(x)) && err.some((x) => /carriles/.test(x)));
});

test('dibujo: renglones y rutas ortogonales', () => {
  assert.ok(renglones('Recibir y revisar documentación').every((r) => r.length <= 15));
  const r = ruta({ tipo: 'tarea', carril: 0, col: 0 }, { tipo: 'tarea', carril: 1, col: 2 });
  assert.ok(r.d.startsWith('M'));
});
