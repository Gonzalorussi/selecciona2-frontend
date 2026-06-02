import {
    FaTrophy,
    FaFutbol,
    FaTimesCircle,
    FaCheckCircle,
} from "react-icons/fa";

export default function TeamCard({
    team,
    onEdit,
}) {
    const isEliminated =
        team.eliminado === true;

    return (
        <div
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl

                transition-all
                duration-300

                hover:border-cyan-400/20
                hover:-translate-y-1
            "
        >
            {/* glow */}
            <div
                className="
                    absolute
                    inset-0
                    opacity-0
                    group-hover:opacity-100
                    transition
                    bg-gradient-to-br
                    from-cyan-500/5
                    to-transparent
                "
            />

            <div className="relative z-10 p-6">

                {/* HEADER */}
                <div className="flex items-start justify-between gap-4 pr-24">

                    <div className="flex items-center gap-4 py-6">

                        <img
                            src={team.bandera}
                            alt={team.nombre}
                            className="
                                w-16
                                h-16
                                rounded-2xl
                                object-cover
                                border
                                border-white/10
                            "
                        />

                        <div>
                            <h3
                                className="
                                    text-xl
                                    font-black
                                    text-white
                                "
                            >
                                {team.nombre}
                            </h3>

                            <p
                                className="
                                    text-zinc-500
                                    text-sm
                                "
                            >
                                {team.confederacion}
                            </p>
                        </div>
                    </div>

                    <div
                        className={`
                            absolute
                            top-4
                            right-4

                            px-2.5 py-1
                            rounded-full
                            text-[10px]
                            font-bold
                            whitespace-nowrap

                            ${isEliminated
                                ? `
                                    bg-red-500/10
                                    text-red-300
                                    border border-red-500/20
                                `
                                : `
                                    bg-green-500/10
                                    text-green-300
                                    border border-green-500/20
                                `
                            }
                        `}
                    >
                        {isEliminated
                            ? "Eliminado"
                            : "En competencia"}
                    </div>
                </div>

                {/* INFO */}
                <div
                    className="
                        mt-6
                        grid
                        grid-cols-2
                        gap-4
                    "
                >
                    <div
                        className="
                            rounded-2xl
                            bg-black/20
                            p-4
                            text-center
                        "
                    >
                        <p className="text-zinc-500 text-xs">
                            Grupo
                        </p>

                        <p className="text-xl font-bold">
                            {team.group || "-"}
                        </p>
                    </div>

                    <div
                        className="
                            rounded-2xl
                            bg-black/20
                            p-4
                            text-center
                        "
                    >
                        <p className="text-zinc-500 text-xs">
                            Ranking FIFA
                        </p>

                        <p className="text-xl font-bold">
                            #{team.rankingFifa}
                        </p>
                    </div>
                </div>

                {/* STATS */}
                <div
                    className="
                        mt-6
                        grid
                        grid-cols-3
                        gap-3
                    "
                >
                    <div
                        className="
                            rounded-2xl
                            bg-black/20
                            p-3
                            text-center
                        "
                    >
                        <FaTrophy
                            className="
                                mx-auto
                                mb-2
                                text-yellow-300
                            "
                        />

                        <p className="text-xs text-zinc-500">
                            PTS
                        </p>

                        <p className="font-black text-lg">
                            {team.points}
                        </p>
                    </div>

                    <div
                        className="
                            rounded-2xl
                            bg-black/20
                            p-3
                            text-center
                        "
                    >
                        <FaFutbol
                            className="
                                mx-auto
                                mb-2
                                text-green-300
                            "
                        />

                        <p className="text-xs text-zinc-500">
                            GF
                        </p>

                        <p className="font-black text-lg">
                            {team.goalsFor}
                        </p>
                    </div>

                    <div
                        className="
                            rounded-2xl
                            bg-black/20
                            p-3
                            text-center
                        "
                    >
                        <FaTimesCircle
                            className="
                                mx-auto
                                mb-2
                                text-red-300
                            "
                        />

                        <p className="text-xs text-zinc-500">
                            GC
                        </p>

                        <p className="font-black text-lg">
                            {team.goalsAgainst}
                        </p>
                    </div>
                </div>

                {/* RECORD */}
                <div
                    className="
                        mt-6
                        flex
                        items-center
                        justify-center
                        gap-3
                        text-sm
                    "
                >
                    <span className="text-green-400">
                        G {team.wins}
                    </span>

                    <span className="text-yellow-400">
                        E {team.draws}
                    </span>

                    <span className="text-red-400">
                        P {team.losses}
                    </span>
                </div>

                {/* FOOTER */}
                <div
                    className="
                        mt-6
                        flex
                        justify-end
                    "
                >
                    <button
                        onClick={() =>
                            onEdit(team)
                        }
                        className="
                            px-4
                            py-2
                            rounded-xl

                            bg-cyan-500
                            text-black
                            font-semibold

                            hover:bg-cyan-400
                            transition
                        "
                    >
                        Editar
                    </button>
                </div>
            </div>
        </div>
    );
}