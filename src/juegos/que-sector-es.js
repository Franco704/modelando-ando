import { barajar } from './indice.js';
import { relampago } from './relampago.js';

const CASOS = [
  ['Un ingenio azucarero', 'secundario', 'Transforma la caña en azúcar.'], ['Una finca de limones', 'primario', 'Extrae riqueza natural sin manufacturarla.'],
  ['Un banco', 'terciario', 'Presta un servicio.'], ['Una mina de litio', 'primario', 'Extracción.'], ['Una fábrica de alfajores', 'secundario', 'Manufactura.'],
  ['Una escuela', 'terciario', 'La educación es un servicio.'], ['Una software factory', 'terciario', 'Presta servicios de desarrollo.'],
  ['Una curtiembre', 'secundario', 'Transforma cueros.'], ['Un tambo que vende la leche sin procesar', 'primario', 'Producción primaria.'],
  ['EANA', 'terciario', 'Servicio de navegación aérea.'], ['Una empresa de colectivos', 'terciario', 'Transporte.'],
  ['Una fábrica de juguetes', 'secundario', 'Manufactura juguetes.'], ['Un aserradero', 'secundario', 'Transforma la madera.'],
  ['Una pesquera que vende el pescado entero congelado', 'primario', 'Solo envasado elemental.'], ['Un hospital', 'terciario', 'Servicio de salud.'],
  ['Una bodega que elabora vino', 'secundario', 'Transforma la uva.'], ['Un supermercado', 'terciario', 'Intermediación comercial: servicio.'],
];

export default {
  montar(j) {
    return relampago(j, {
      banco: barajar(CASOS).map(([org, ok, por]) => ({ consigna: () => j.h('p', { class: 'juego__fragmento' }, org), ok, por })),
      opciones: [['primario', 'Primario'], ['secundario', 'Secundario'], ['terciario', 'Terciario']],
      pregunta: '¿A qué sector de la economía pertenece?', unidad: 'organizaciones',
    });
  },
};
