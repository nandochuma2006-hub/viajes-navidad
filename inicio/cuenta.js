const MS_POR_DIA = 86_400_000;

export function diasParaNavidad(fecha) {
  // Date.UTC evita errores por cambios de horario.
  const anio = fecha.getFullYear();
  const hoy = Date.UTC(anio, fecha.getMonth(), fecha.getDate());
  const deEsteAnio = Date.UTC(anio, 11, 25);
  const navidad = hoy > deEsteAnio ? Date.UTC(anio + 1, 11, 25) : deEsteAnio;
  return (navidad - hoy) / MS_POR_DIA;
}

export function mensajeNavidad(dias) {
  if (dias === 0) return "¡Hoy es Navidad!";
  return dias === 1 ? "Falta 1 día para Navidad" : `Faltan ${dias} días para Navidad`;
}
