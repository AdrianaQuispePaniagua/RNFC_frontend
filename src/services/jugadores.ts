import type { Jugador, JugadorNuevo } from '../types/Jugador';
import { comoRegistro, numeroVisible, textoVisible } from '../utils/datosApi';
import { obtenerJson, peticionJson } from './api';

const URL = '/api/jugadores';

function normalizarJugador(datos: unknown): Jugador {
  const jugador = comoRegistro(datos);
  const club = comoRegistro(jugador.club);
  const idClub =
    jugador.clubId ??
    jugador.idClub ??
    club.id ??
    club.idClub ??
    club.clubId;

  return {
    ...jugador,
    id: numeroVisible(jugador.id ?? jugador.idJugador),
    nombre: textoVisible(jugador.nombre),
    apellido: textoVisible(jugador.apellido),
    fechaNacimiento: textoVisible(jugador.fechaNacimiento),
    nacionalidad: textoVisible(jugador.nacionalidad),
    posicion: textoVisible(jugador.posicion) as Jugador['posicion'],
    pieDominante: textoVisible(jugador.pieDominante) as Jugador['pieDominante'],
    dorsal: numeroVisible(jugador.dorsal),
    clubId: numeroVisible(idClub),
    gestorId:
      jugador.gestorId === undefined && jugador.gestor === undefined
        ? undefined
        : numeroVisible(jugador.gestorId ?? jugador.gestor),
    partidos: numeroVisible(jugador.partidos),
    goles: numeroVisible(jugador.goles),
  };
}

function normalizarJugadores(datos: unknown): Jugador[] {
  if (!Array.isArray(datos)) {
    throw new Error('La respuesta de jugadores no tiene un formato válido.');
  }
  return datos.map(normalizarJugador);
}

// Lista completa de jugadores
export async function obtenerJugadores(): Promise<Jugador[]> {
  return normalizarJugadores(await obtenerJson<unknown>(URL));
}

// Plantel de un club (para el Gestor Deportivo)
export async function obtenerJugadoresPorClub(clubId: number): Promise<Jugador[]> {
  return normalizarJugadores(await obtenerJson<unknown>(`${URL}?clubId=${clubId}`));
}

// Un jugador por id; si no existe lanza "El recurso solicitado no existe."
export async function obtenerJugadorPorId(id: number): Promise<Jugador> {
  return normalizarJugador(await obtenerJson<unknown>(`${URL}/${id}`));
}

// Crea un jugador sin partidos ni goles; la API asigna el id y lo devuelve
export async function crearJugador(jugador: JugadorNuevo): Promise<Jugador> {
  const respuesta = await peticionJson<unknown>(URL, 'POST', {
    ...jugador,
    partidos: 0,
    goles: 0,
  });
  return normalizarJugador(respuesta);
}

// Actualiza los datos del formulario. Usa PATCH porque PUT reemplazaría
// el jugador completo y se perderían partidos y goles
export async function actualizarJugador(id: number, jugador: JugadorNuevo): Promise<Jugador> {
  const respuesta = await peticionJson<unknown>(`${URL}/${id}`, 'PATCH', jugador);
  return normalizarJugador(respuesta);
}

// Cambia solo los campos enviados (ej. { dorsal: 10 })
export async function actualizarParcialJugador(
  id: number,
  cambios: Partial<JugadorNuevo>,
): Promise<Jugador> {
  const respuesta = await peticionJson<unknown>(`${URL}/${id}`, 'PATCH', cambios);
  return normalizarJugador(respuesta);
}

export function eliminarJugador(id: number): Promise<void> {
  return peticionJson<void>(`${URL}/${id}`, 'DELETE');
}
