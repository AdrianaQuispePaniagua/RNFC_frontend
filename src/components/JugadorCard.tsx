import type { JugadorConClub, Posicion } from '../types/Jugador';
import { textoVisible } from '../utils/datosApi';
import { calcularEdad } from '../utils/jugadores';

const COLOR_POSICION: Record<Posicion, string> = {
  Arquero: 'bg-amber-400 text-amber-950',
  Defensa: 'bg-blue-600 text-white',
  Mediocampista: 'bg-green-600 text-white',
  Delantero: 'bg-red-600 text-white',
};

interface Props {
  jugador: JugadorConClub;
  onSeleccionar?: () => void;
  seleccionado?: boolean;
}

export default function JugadorCard({ jugador, onSeleccionar, seleccionado = false }: Props) {
  const { club } = jugador;
  const posicion = textoVisible(jugador.posicion, 'Posición') as Posicion;
  const pieDominante = textoVisible(jugador.pieDominante, 'No informado');
  const nombreClub = textoVisible(club?.nombreCorto ?? club?.nombre, 'Sin club');
  const escudo = textoVisible(club?.escudo);

  return (
    <article className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Posición y dorsal */}
      <div className="flex items-center justify-between">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${COLOR_POSICION[posicion] ?? 'bg-slate-500 text-white'}`}>
          {posicion}
        </span>
        <span className="text-2xl font-black text-rnfc-rojo">#{jugador.dorsal}</span>
      </div>

      {/* Nombre y club */}
      <h3 className="mt-3 text-lg leading-tight font-bold text-rnfc-azul">
        {jugador.nombre} {jugador.apellido}
      </h3>
      <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
        {escudo && <img src={escudo} alt="" className="h-5 w-5 object-contain" />}
        <span>{nombreClub}</span>
      </div>

      {/* Datos del jugador */}
      <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-slate-100 pt-3 text-sm">
        <dt className="text-slate-500">Nacionalidad</dt>
        <dd className="text-right font-semibold">{jugador.nacionalidad}</dd>
        <dt className="text-slate-500">Edad</dt>
        <dd className="text-right font-semibold">{calcularEdad(jugador.fechaNacimiento)} años</dd>
        <dt className="text-slate-500">Pie dominante</dt>
        <dd className="text-right font-semibold">{pieDominante}</dd>
        <dt className="text-slate-500">Partidos jugados</dt>
        <dd className="text-right font-semibold">{jugador.partidos}</dd>
      </dl>
      {onSeleccionar && (
        <button
          type="button"
          onClick={onSeleccionar}
          disabled={seleccionado}
          className="mt-4 w-full rounded-xl bg-rnfc-blue px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rnfc-red-dark disabled:cursor-not-allowed disabled:bg-emerald-100 disabled:text-emerald-800"
        >
          {seleccionado ? 'Ya está en tu equipo' : 'Elegir para mi equipo'}
        </button>
      )}
    </article>
  );
}
