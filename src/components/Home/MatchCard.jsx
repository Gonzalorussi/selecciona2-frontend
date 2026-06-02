export default function MatchCard({ match, homeTeam, awayTeam }) {
  const date = new Date(match.startsAt);

  return (
    <div
      className="
        group
        rounded-3xl
        border border-white/5
        bg-zinc-900/60
        backdrop-blur-md
        p-6
        transition-all duration-300
        hover:-translate-y-1
        hover:border-cyan-400/20
        hover:bg-zinc-900
      "
    >
      {/* Fecha */}
      <div className="mb-6 text-center">
        <p className="text-sm text-zinc-400">
          {date.toLocaleDateString("es-AR", {
            day: "numeric",
            month: "long",
          })}
        </p>

        <p className="text-sm text-zinc-500">
          {date.toLocaleTimeString("es-AR", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      {/* Equipos */}
      <div className="flex items-center justify-between gap-4">

        {/* Local */}
        <div className="flex flex-col items-center flex-1">
          <img
            src={homeTeam?.bandera}
            alt={homeTeam?.nombre}
            className="h-16 w-16 object-contain"
          />

          <span className="mt-3 text-sm font-medium text-white text-center">
            {homeTeam?.nombre}
          </span>
        </div>

        {/* VS */}
        <div className="flex flex-col items-center">
          <span className="text-lg font-bold text-cyan-400">
            VS
          </span>

          <span className="mt-1 text-xs text-zinc-500">
            Grupo {match.group}
          </span>
        </div>

        {/* Visitante */}
        <div className="flex flex-col items-center flex-1">
          <img
            src={awayTeam?.bandera}
            alt={awayTeam?.nombre}
            className="h-16 w-16 object-contain"
          />

          <span className="mt-3 text-sm font-medium text-white text-center">
            {awayTeam?.nombre}
          </span>
        </div>
      </div>
    </div>
  );
}