import { useEffect, useState } from "react";

export default function ProPredictionCard({
    match,
    draft,
    onDraftChange,
    onSave,
    saving,
    saved,
    homeTeamData,
    awayTeamData,
}) {
    const isLocked = new Date(match.startsAt) < new Date();
    const [animate, setAnimate] = useState(false);

    const homeScore = draft?.homeScore ?? null;
    const awayScore = draft?.awayScore ?? null;
    const [show, setShow] = useState(false);

    const animationClass = animate ? "scale-[1.02] shadow-lg shadow-white/10" : "";

    const result =
        homeScore !== null && awayScore !== null
            ? homeScore > awayScore
                ? "home"
                : awayScore > homeScore
                    ? "away"
                    : "draw"
            : null;

    const winnerTeam =
        result === "home"
            ? homeTeamData
            : result === "away"
                ? awayTeamData
                : null;

    useEffect(() => {
        if (result !== null) {
            setShow(false);

            const t = setTimeout(() => {
                setShow(true);
            }, 100);
            return () => clearTimeout(t);
        }
    }, [result]);

    function buildGradient(colors) {
        if (!colors) return "#1f2937"; // fallback

        const { primary, secondary, terciary } = colors;

        if (primary && secondary && terciary) {
            return `linear-gradient(90deg, ${primary}, ${secondary}, ${terciary})`;
        }

        if (primary && secondary) {
            return `linear-gradient(90deg, ${primary}, ${secondary})`;
        }

        return primary || "#1f2937";
    }

    const enterFrom =
        result === "home"
            ? "-translate-x-6 opacity-0"
            : result === "away"
                ? "translate-x-6 opacity-0"
                : "opacity-0";

    return (
        <div
            className="
            rounded-2xl
            border border-white/5
            bg-zinc-900/40
            p-4 sm:p-5
        "
        >

            {/* FECHA */}
            <div className="text-[11px] sm:text-xs text-zinc-400 text-center mb-4">
                {new Date(match.startsAt).toLocaleString("es-AR", {
                    day: "2-digit",
                    month: "long",
                    hour: "2-digit",
                    minute: "2-digit",
                })}
            </div>

            {/* MATCH ROW */}
            <div className="flex flex-col gap-4 sm:gap-5 mb-4">

                {/* HOME */}
                <div className="flex items-center justify-between gap-3">

                    {/* TEAM INFO */}
                    <div className="flex items-center gap-2 min-w-0 flex-1">

                        {/* FLAG */}
                        {homeTeamData?.bandera && (
                            <img
                                src={homeTeamData.bandera}
                                className="w-8 h-6 rounded border border-white/10 object-cover shrink-0"
                            />
                        )}

                        {/* NAME + RANK */}
                        <div className="min-w-0">
                            <p className="text-white text-sm sm:text-base font-medium truncate">
                                {match.homeTeam}
                            </p>

                            <p className="text-[11px] text-zinc-500">
                                FIFA #{homeTeamData?.rankingFifa ?? "-"}
                            </p>
                        </div>
                    </div>

                    {/* SCORE */}
                    <input
                        type="number"
                        min="0"
                        disabled={isLocked}
                        value={draft?.homeScore ?? ""}
                        onChange={(e) =>
                            onDraftChange(match.id, "homeScore", e.target.value)
                        }
                        className="
                        w-14
                        bg-zinc-800
                        text-center
                        rounded-lg
                        py-2
                        text-white
                        font-semibold
                        shrink-0
                    "
                    />
                </div>

                {/* VS */}
                <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-white/5" />

                    <span className="text-xs font-bold tracking-[0.3em] text-zinc-500">
                        VS
                    </span>

                    <div className="h-px flex-1 bg-white/5" />
                </div>

                {/* AWAY */}
                <div className="flex items-center justify-between gap-3">

                    {/* TEAM INFO */}
                    <div className="flex items-center gap-2 min-w-0 flex-1">

                        {/* FLAG */}
                        {awayTeamData?.bandera && (
                            <img
                                src={awayTeamData.bandera}
                                className="w-8 h-6 rounded border border-white/10 object-cover shrink-0"
                            />
                        )}

                        {/* NAME + RANK */}
                        <div className="min-w-0">
                            <p className="text-white text-sm sm:text-base font-medium truncate">
                                {match.awayTeam}
                            </p>

                            <p className="text-[11px] text-zinc-500">
                                FIFA #{awayTeamData?.rankingFifa ?? "-"}
                            </p>
                        </div>
                    </div>

                    {/* SCORE */}
                    <input
                        type="number"
                        min="0"
                        disabled={isLocked}
                        value={draft?.awayScore ?? ""}
                        onChange={(e) =>
                            onDraftChange(match.id, "awayScore", e.target.value)
                        }
                        className="
                        w-14
                        bg-zinc-800
                        text-center
                        rounded-lg
                        py-2
                        text-white
                        font-semibold
                        shrink-0
                    "
                    />
                </div>
            </div>

            {/* RESULT BANNER */}
            <div className={`mb-4 transition-all duration-300 ${animationClass}`}>

                {result === "draw" && (
                    <div className="w-full bg-yellow-500 text-black text-center py-2 rounded-xl font-medium text-sm sm:text-base">
                        Empate
                    </div>
                )}

                {(result === "home" || result === "away") && winnerTeam?.colors && (
                    <div
                        className={`
                        w-full
                        py-2
                        rounded-xl
                        text-center
                        font-semibold
                        relative
                        overflow-hidden
                        transition-all
                        duration-300
                        ease-out
                        text-sm
                        sm:text-base
                        ${show ? "translate-x-0 opacity-100" : enterFrom}
                    `}
                        style={{
                            background: buildGradient(winnerTeam.colors),
                        }}
                    >
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />

                        <span className="relative z-10 text-white">
                            Gana {winnerTeam.nombre}
                        </span>
                    </div>
                )}
            </div>

            {/* SAVE */}
            <div className="flex justify-center">
                <button
                    disabled={isLocked}
                    onClick={() => onSave(match.id)}
                    className="
                    w-full sm:w-auto
                    bg-blue-500
                    px-5
                    py-3
                    rounded-xl
                    disabled:opacity-50
                    font-medium
                    transition-all
                    hover:bg-blue-400
                "
                >
                    {saving ? "Guardando..." : "Guardar predicción"}
                </button>
            </div>

            {saved && (
                <p className="text-green-400 text-xs text-center mt-3">
                    ✓ Guardado
                </p>
            )}
        </div>
    );
}