type Registro = Record<string, unknown>;

export function comoRegistro(valor: unknown): Registro {
  return valor !== null && typeof valor === 'object' && !Array.isArray(valor)
    ? (valor as Registro)
    : {};
}

// Acepta tanto el texto plano del mock local como las relaciones del backend.
export function textoVisible(valor: unknown, respaldo = ''): string {
  if (typeof valor === 'string') return valor;
  if (typeof valor === 'number' || typeof valor === 'boolean') return String(valor);
  if (valor === null || typeof valor !== 'object') return respaldo;

  const registro = comoRegistro(valor);
  for (const clave of ['descripcion', 'nombreCorto', 'nombre', 'label', 'valor']) {
    const texto = registro[clave];
    if (typeof texto === 'string' || typeof texto === 'number') return String(texto);
  }

  return respaldo;
}

export function numeroVisible(valor: unknown, respaldo = 0): number {
  const candidato =
    valor !== null && typeof valor === 'object'
      ? (() => {
          const registro = comoRegistro(valor);
          return registro.id ?? registro.idClub ?? registro.idJugador ?? registro.clubId;
        })()
      : valor;
  const numero = typeof candidato === 'number' ? candidato : Number(candidato);
  return Number.isFinite(numero) ? numero : respaldo;
}
