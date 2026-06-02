export default function FreePredictionCard({
  match,
  prediction,
  onPick,
  homeTeamData,
  awayTeamData
}) {
  const isLocked = new Date(match.startsAt) < new Date();

  return (
    <div className="rounded-2xl border border-white/5 bg-zinc-900/40 p-4 sm:p-5 hover:border-cyan-400/20 transition">

      {/* Fecha */}
      <div className="text-[11px] sm:text-xs text-zinc-400 text-center mb-4">
        {new Date(match.startsAt).toLocaleString("es-AR", {
          day: "2-digit",
          month: "long",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>

      {/* MATCH VISUAL */}
      <div className="flex items-center justify-between gap-3 sm:gap-6 mb-5">

        {/* HOME */}
        <div className="flex flex-col items-center flex-1 min-w-0">
          {homeTeamData?.bandera && (
            <img
              src={homeTeamData.bandera}
              className="w-8 h-6 sm:w-10 sm:h-7 object-cover rounded border border-white/10"
            />
          )}

          <p className="text-white text-xs sm:text-sm mt-2 font-semibold text-center break-words">
            {match.homeTeam}
          </p>

          <p className="text-[10px] sm:text-xs text-zinc-400">
            {homeTeamData?.rankingFifa
              ? `#${homeTeamData.rankingFifa}`
              : ""}
          </p>
        </div>

        <div className="text-zinc-500 font-bold text-xs sm:text-sm shrink-0">
          VS
        </div>

        {/* AWAY */}
        <div className="flex flex-col items-center flex-1 min-w-0">
          {awayTeamData?.bandera && (
            <img
              src={awayTeamData.bandera}
              className="w-8 h-6 sm:w-10 sm:h-7 object-cover rounded border border-white/10"
            />
          )}

          <p className="text-white text-xs sm:text-sm mt-2 font-semibold text-center break-words">
            {match.awayTeam}
          </p>

          <p className="text-[10px] sm:text-xs text-zinc-400">
            {awayTeamData?.rankingFifa
              ? `#${awayTeamData.rankingFifa}`
              : ""}
          </p>
        </div>

      </div>

      {/* ACTIONS */}
      <div className="grid grid-cols-3 gap-2">

        <button
          disabled={isLocked}
          onClick={() => onPick(match.id, "home")}
          className={`
            min-h-[56px]
            px-2
            py-2
            rounded-xl
            text-[11px]
            sm:text-sm
            font-medium
            leading-tight
            break-words
            transition
            hover:cursor-pointer

            ${prediction?.result === "home"
              ? "bg-green-500 text-black"
              : "bg-zinc-800 text-white hover:bg-zinc-700"}

            ${isLocked && "opacity-40 cursor-not-allowed"}
          `}
        >
          {match.homeTeam}
        </button>

        <button
          disabled={isLocked}
          onClick={() => onPick(match.id, "draw")}
          className={`
            min-h-[56px]
            px-2
            py-2
            rounded-xl
            text-[11px]
            sm:text-sm
            font-medium
            transition
            hover:cursor-pointer

            ${prediction?.result === "draw"
              ? "bg-yellow-500 text-black"
              : "bg-zinc-800 text-white hover:bg-zinc-700"}

            ${isLocked && "opacity-40 cursor-not-allowed"}
          `}
        >
          Empate
        </button>

        <button
          disabled={isLocked}
          onClick={() => onPick(match.id, "away")}
          className={`
            min-h-[56px]
            px-2
            py-2
            rounded-xl
            text-[11px]
            sm:text-sm
            font-medium
            leading-tight
            break-words
            transition
            hover:cursor-pointer

            ${prediction?.result === "away"
              ? "bg-green-500 text-black"
              : "bg-zinc-800 text-white hover:bg-zinc-700"}

            ${isLocked && "opacity-40 cursor-not-allowed"}
          `}
        >
          {match.awayTeam}
        </button>

      </div>

      {isLocked && (
        <p className="text-red-400 text-[11px] sm:text-xs text-center mt-3">
          Partido en curso - picks bloqueados
        </p>
      )}

    </div>
  );
}