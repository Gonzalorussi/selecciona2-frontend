import { Link } from "react-router-dom";

import {
    FaUsers,
    FaLock,
    FaGlobeAmericas,
    FaArrowRight,
} from "react-icons/fa";

export default function LeagueCard({
    league,
    isMember = false,
    onJoin,
}) {
    return (
        <div
            className="
            group
            relative
            overflow-hidden
            rounded-3xl
            border border-white/5
            bg-zinc-900/60
            transition-all
            duration-300

            hover:-translate-y-1
            hover:border-white/10
            hover:shadow-2xl
            hover:shadow-black/40
        "
        >

            {/* COVER */}
            <div className="
            relative
            h-40 sm:h-44
            overflow-hidden
        ">

                <img
                    src={
                        league.imageUrl ||
                        "https://placehold.co/600x400/18181b/ffffff?text=Liga"
                    }
                    alt={league.name}
                    className="
                    h-full w-full
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-105
                "
                />

                {/* overlay */}
                <div className="
                absolute inset-0
                bg-gradient-to-t
                from-zinc-950
                via-zinc-950/30
                to-transparent
            " />

                {/* badge */}
                <div className="
                absolute
                top-3 right-3
                sm:top-4 sm:right-4
            ">
                    <div
                        className={`
                        inline-flex
                        items-center gap-2
                        rounded-full
                        border
                        px-3 py-1
                        text-[11px] sm:text-xs
                        font-semibold
                        backdrop-blur-md

                        ${league.isPrivate
                                ? `
                                border-yellow-400/20
                                bg-black/40
                                text-yellow-300
                            `
                                : `
                                border-cyan-400/20
                                bg-black/40
                                text-cyan-300
                            `
                            }
                    `}
                    >
                        {league.isPrivate ? (
                            <>
                                <FaLock />
                                Privada
                            </>
                        ) : (
                            <>
                                <FaGlobeAmericas />
                                Pública
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <div className="
            flex flex-col
            p-5 sm:p-6
            min-h-[240px]
        ">

                {/* title */}
                <div className="mb-3">

                    <h2 className="
                    line-clamp-1
                    text-xl sm:text-2xl
                    font-bold
                    text-white
                ">
                        {league.name}
                    </h2>

                    <p className="
                    mt-1
                    text-sm
                    text-zinc-500
                    truncate
                ">
                        Creada por {league.ownerName}
                    </p>
                </div>

                {/* description */}
                <p className="
                flex-1
                min-h-[72px]
                text-sm
                leading-relaxed
                text-zinc-400
                line-clamp-3
            ">
                    {league.description || "Sin descripción."}
                </p>

                {/* footer */}
                <div className="
                mt-6
                flex flex-col
                gap-4
                sm:flex-row
                sm:items-center
                sm:justify-between
            ">

                    {/* members */}
                    <div className="
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    text-zinc-400
                ">
                        <FaUsers />

                        <span>
                            {league.membersCount || 0} miembros
                        </span>
                    </div>

                    {/* action */}
                    {isMember ? (
                        <Link
                            to={`/ligas/${league.id}`}
                            className="
                            inline-flex
                            items-center
                            justify-center
                            gap-2

                            w-full sm:w-auto

                            rounded-xl
                            bg-white
                            px-4 py-3
                            text-sm
                            font-semibold
                            text-black

                            transition-all
                            duration-300

                            hover:scale-105
                            hover:bg-zinc-100
                        "
                        >
                            Ver liga

                            <FaArrowRight className="text-xs" />
                        </Link>
                    ) : (
                        <button
                            onClick={() => onJoin(league.id)}
                            className="
                            w-full sm:w-auto

                            rounded-xl
                            bg-zinc-800
                            px-4 py-3

                            text-sm
                            font-semibold

                            transition-all
                            duration-300

                            hover:bg-zinc-700
                            hover:cursor-pointer
                        "
                        >
                            Unirme
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}