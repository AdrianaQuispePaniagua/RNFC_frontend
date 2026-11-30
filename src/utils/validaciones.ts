export const esDorsalValido = (dorsal: number): boolean =>
  Number.isInteger(dorsal) && dorsal >= 1 && dorsal <= 99;

export const esCorreoValido = (correo: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

export const puedeGestionarJugadores = (rol: string): boolean =>
  rol === 'GESTOR' || rol === 'ADMIN';