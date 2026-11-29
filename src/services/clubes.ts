import type { Club } from '../types/Club';
import { comoRegistro, numeroVisible, textoVisible } from '../utils/datosApi';
import { obtenerJson } from './api';

const URL = '/api/clubs';

function normalizarClub(datos: unknown): Club {
  const club = comoRegistro(datos);
  const nombre = textoVisible(club.nombre ?? club.name);
  const nombreCorto = textoVisible(club.nombreCorto ?? club.shortName, nombre);

  return {
    ...club,
    id: numeroVisible(club.id ?? club.idClub ?? club.clubId),
    nombre,
    nombreCorto,
    ciudad: textoVisible(club.ciudad ?? club.city),
    fundacion: numeroVisible(club.fundacion ?? club.anioFundacion ?? club.foundationYear),
    escudo: textoVisible(club.escudo ?? club.logo),
  };
}

export async function obtenerClubes(): Promise<Club[]> {
  const datos = await obtenerJson<unknown>(URL);
  if (!Array.isArray(datos)) {
    throw new Error('La respuesta de clubes no tiene un formato válido.');
  }
  return datos.map(normalizarClub);
}
