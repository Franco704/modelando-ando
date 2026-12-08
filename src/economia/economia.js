// Cuentas de la Unidad 2: punto de equilibrio y productividad (fórmulas del cuadernillo).

export const margen = (p, cv) => p - cv;

// Qo = CF / (p − cv); null si el precio no cubre el costo variable (no hay equilibrio).
export function equilibrio({ cf, p, cv }) {
  const mc = margen(p, cv);
  if (mc <= 0) return null;
  const q = cf / mc;
  return { mc, q, v: q * p };
}

export const resultado = ({ cf, p, cv }, q) => ({ ventas: p * q, cvTotal: cv * q, cf, ganancia: (p - cv) * q - cf });

// Unidades para ganar G: (G + CF) / mc.
export const unidadesParaGanar = ({ cf, p, cv }, g) => (p - cv > 0 ? (g + cf) / (p - cv) : null);

// insumos: { nombre: monto }. Parciales por insumo, factor total (mano de obra + capital) y total.
export function productividad(produccion, insumos) {
  const total = Object.values(insumos).reduce((a, b) => a + b, 0);
  const parciales = Object.fromEntries(Object.entries(insumos).map(([k, v]) => [k, v ? produccion / v : null]));
  const factor = (insumos.manoDeObra ?? 0) + (insumos.capital ?? 0);
  return { parciales, factorTotal: factor ? produccion / factor : null, total: total ? produccion / total : null };
}

export const porHoraHombre = (unidades, personas, horas, dias) => unidades / (personas * horas * dias);
export const eficiencia = (real, estandar) => real / estandar;
