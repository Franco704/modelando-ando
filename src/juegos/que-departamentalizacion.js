import { barajar } from './indice.js';
import { relampago } from './relampago.js';

const OPCIONES = [['funciones', 'Funciones'], ['productos', 'Productos'], ['territorio', 'Territorio'], ['clientes', 'Clientes'], ['canales', 'Canales'], ['procesos', 'Procesos'], ['turnos', 'Turnos'], ['numerico', 'Grupo numérico']];
const CASOS = [
  ['Gerencias de Producción, Comercialización y Recursos Humanos', 'funciones', 'Cada una agrupa una función básica.'],
  ['Departamento Resmas y Departamento Cartulinas', 'productos', 'Según el bien que se fabrica.'],
  ['Sucursal NOA, Sucursal Cuyo y Sucursal Patagonia', 'territorio', 'Según la zona geográfica.'],
  ['Sección Mayoristas y Sección Minoristas', 'clientes', 'Según a quién se vende.'],
  ['Venta en local y venta online', 'canales', 'Según el medio por el que llega al cliente.'],
  ['División Corte, División Armado y División Pintura', 'procesos', 'Según las etapas de fabricación.'],
  ['Turno mañana, turno tarde y turno noche', 'turnos', 'Equipos que rotan.'],
  ['Pelotón 1, Pelotón 2 y Pelotón 3, de 30 soldados cada uno', 'numerico', 'Un tope de personas por grupo, con tareas iguales.'],
  ['Publicidad en medios masivos y promoción en la vía pública', 'canales', 'Según el medio de comunicación.'],
  ['Banca de empresas y banca de individuos', 'clientes', 'Según el tipo de cliente.'],
  ['Comisión 1K1, 1K2 y 1K3 con hasta 40 alumnos', 'numerico', 'Grupos iguales con tope de alumnos.'],
  ['Zona San Miguel de Tucumán y Zona Gran San Miguel', 'territorio', 'Rosa S.A.: el departamento de Ventas.'],
  ['Línea de lácteos y línea de bebidas', 'productos', 'Según lo que se produce.'],
  ['Guardia de bomberos del día y de la noche', 'turnos', 'Por tiempo.'],
  ['Liquidación de sueldos y Selección de personal', 'funciones', 'Funciones derivadas de Administración de personal.'],
];

export default {
  montar(j) {
    return relampago(j, {
      banco: barajar(CASOS).map(([c, ok, por]) => ({ consigna: () => j.h('p', { class: 'juego__fragmento' }, c), ok, por })),
      opciones: OPCIONES, pregunta: '¿Qué criterio de departamentalización se aplica?', unidad: 'organigramas',
    });
  },
};
