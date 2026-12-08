// Codificación, dotación y descripción literal contra el ejemplo resuelto de Rosa S.A. (Unidad 3).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROSA, INDUSTRIAL } from '../src/organizacion/empresas.js';
import { codificar, dotacion, todas, descripcionLiteral, ubicar } from '../src/organizacion/organigrama.js';

const porNombre = (e, n) => todas(e.raiz).find((u) => u.nombre.startsWith(n));

test('códigos de Rosa S.A.', () => {
  const c = codificar(ROSA);
  const esperado = {
    'Gerencia General': '10.000', 'Gerencia de Comercialización': '11.000', 'Asesor': '11.000/A',
    'Departamento de Publicidad': '11.100', 'División Publicidad en medios': '11.110', 'Departamento de Ventas': '11.200',
    'División Zona San Miguel': '11.210', 'Sección Clientes mayoristas (SMT)': '11.211', 'Sección Clientes minoristas (SMT)': '11.212',
    'División Zona Gran': '11.220', 'Sección Clientes mayoristas (GSMT)': '11.221', 'Gerencia de Producción': '12.000',
    'Departamento Resmas': '12.100', 'Departamento Cartulinas': '12.200', 'Sección Almacenamiento': '12.001',
    'Gerencia de Recursos': '13.000', 'Departamento Administración': '13.100', 'División Liquidación': '13.110', 'División Selección': '13.120',
  };
  for (const [n, cod] of Object.entries(esperado)) assert.equal(c.get(porNombre(ROSA, n)), cod, n);
  assert.equal(c.get('Directorio'), '20.000');
});

test('dotación de Rosa S.A.: 133 sin contar al asesor', () => {
  assert.equal(dotacion(ROSA.raiz), 133);
  assert.equal(dotacion(porNombre(ROSA, 'División Zona Gran')), 37);
  assert.equal(dotacion(porNombre(ROSA, 'Gerencia de Producción')), 35);
});

test('descripción literal: un artículo por la GG y por cada gerencia con subunidades', () => {
  const d = descripcionLiteral(ROSA);
  assert.equal(d.length, 4);
  assert.match(d[0].texto, /^Gerencia General \(10\.000\), dependen de ella: 1\) Gerencia de Comercialización \(11\.000\)/);
  assert.ok(d[1].texto.includes('Asesor en estudio de mercado (11.000/A)'));
  assert.equal(d[1].apartados.length, 4); // Publicidad, Ventas y sus dos zonas
});

test('niveles inválidos y ubicación', () => {
  assert.throws(() => codificar({ raiz: { nombre: 'GG', nivel: 1, hijos: [{ nombre: 'X', nivel: 1, hijos: [] }] } }), /nivel/);
  const { pos, columnas } = ubicar(ROSA);
  assert.equal(pos.size, todas(ROSA.raiz).length);
  assert.ok(columnas >= 10);
  assert.doesNotThrow(() => codificar(INDUSTRIAL));
});
