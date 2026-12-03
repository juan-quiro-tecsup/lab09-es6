// Rest: recibe cualquier cantidad de notas en un arreglo
export const promedio = (...notas) => notas.reduce((suma, n) => suma + n, 0) / notas.length;

// Parámetro por defecto: minima vale 13 si no se envía
export const estado = (nota, minima = 13) => (nota >= minima ? "Aprobado" : "Desaprobado");

// Desestructuración en el parámetro + spread + template literal
const reporte = ({ nombre, notas }) => {
  const prom = promedio(...notas);
  return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

// Exportación por defecto
export default reporte;
