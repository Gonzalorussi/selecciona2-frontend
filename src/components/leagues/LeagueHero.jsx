import {
    FaLock,
    FaGlobeAmericas,
    FaUsers,
    FaCopy,
    FaTrash,
    FaSignOutAlt,
    FaCrown,
} from "react-icons/fa";

import Swal from "sweetalert2";

import { auth } from "../../services/firebase";

export default function LeagueHero({
    league,
    onDelete,
    onLeave,
}) {

    const isOwner =
        league.ownerId === auth.currentUser.uid;

    async function copyCode() {
        await navigator.clipboard.writeText(
            league.code
        );

        Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: "Código copiado",
            showConfirmButton: false,
            timer: 1800,
            background: "#18181b",
            color: "#fff",
        });
    }

    return (
        <section
            className="
            relative
            overflow-hidden
            rounded-b-[2rem] sm:rounded-b-[3rem]
            min-h-[480px] sm:min-h-[520px]
            mb-8 sm:mb-12
        "
        >

            {/* COVER */}
            <img
                src={
                    league.imageUrl ||
                    "https://placehold.co/1600x900/18181b/ffffff?text=Liga"
                }
                alt={league.name}
                className="
                absolute inset-0
                w-full h-full
                object-cover
                scale-105
            "
            />

            {/* cinematic overlays */}
            <div
                className="
                absolute inset-0
                bg-gradient-to-br
                from-black/90
                via-zinc-950/75
                to-cyan-950/40
            "
            />

            <div className="absolute inset-0 bg-black/30" />

            {/* glow */}
            <div
                className="
                absolute
                -top-40
                right-0
                w-[300px] sm:w-[500px]
                h-[300px] sm:h-[500px]
                rounded-full
                bg-cyan-500/10
                blur-3xl
            "
            />

            {/* CONTENT */}
            <div
                className="
                relative z-10
                max-w-7xl mx-auto
                min-h-[480px] sm:min-h-[520px]
                px-4 sm:px-6 md:px-10
                py-8 sm:py-10
                flex flex-col
                justify-end
            "
            >

                {/* TOP BADGES */}
                <div
                    className="
                    flex flex-wrap
                    items-center
                    gap-2 sm:gap-3
                    mb-5 sm:mb-6
                "
                >

                    {/* visibility */}
                    <div
                        className={`
                        inline-flex
                        items-center gap-2
                        px-3 sm:px-4
                        py-2
                        rounded-full
                        backdrop-blur-md
                        border
                        text-xs sm:text-sm
                        font-semibold

                        ${league.isPrivate
                                ? `
                                    bg-yellow-500/10
                                    border-yellow-400/20
                                    text-yellow-300
                                `
                                : `
                                    bg-cyan-500/10
                                    border-cyan-400/20
                                    text-cyan-300
                                `
                            }
                    `}
                    >
                        {league.isPrivate ? (
                            <>
                                <FaLock />
                                Liga privada
                            </>
                        ) : (
                            <>
                                <FaGlobeAmericas />
                                Liga pública
                            </>
                        )}
                    </div>

                    {/* owner */}
                    {isOwner && (
                        <div
                            className="
                            inline-flex
                            items-center gap-2
                            px-3 sm:px-4
                            py-2
                            rounded-full
                            bg-white/10
                            border border-white/10
                            backdrop-blur-md
                            text-xs sm:text-sm
                            font-semibold
                            text-white
                        "
                        >
                            <FaCrown className="text-yellow-300" />

                            Administrás esta liga
                        </div>
                    )}
                </div>

                {/* TITLE */}
                <h1
                    className="
                    text-4xl
                    sm:text-5xl
                    md:text-6xl
                    lg:text-7xl
                    font-black
                    leading-[0.95]
                    max-w-4xl
                    break-words
                "
                >
                    {league.name}
                </h1>

                {/* DESCRIPTION */}
                <p
                    className="
                    mt-5 sm:mt-6
                    text-zinc-300
                    text-base sm:text-lg md:text-xl
                    leading-relaxed
                    max-w-2xl
                "
                >
                    {league.description ||
                        "Competí contra otros usuarios y escalá posiciones en el ranking."}
                </p>

                {/* STATS */}
                <div
                    className="
                    grid
                    grid-cols-1 sm:grid-cols-2
                    gap-4
                    mt-8
                    max-w-2xl
                "
                >

                    {/* members */}
                    <div
                        className="
                        backdrop-blur-md
                        bg-white/[0.06]
                        border border-white/10
                        rounded-2xl
                        px-5 py-4
                    "
                    >
                        <div
                            className="
                            flex items-center
                            gap-2
                            text-zinc-400
                            text-sm
                            mb-2
                        "
                        >
                            <FaUsers />

                            Miembros
                        </div>

                        <p className="text-2xl sm:text-3xl font-black">
                            {league.membersCount}
                        </p>
                    </div>

                    {/* code */}
                    <button
                        onClick={copyCode}
                        className="
                        group
                        text-left
                        backdrop-blur-md
                        bg-cyan-500/10
                        border border-cyan-400/20
                        rounded-2xl
                        px-5 py-4
                        hover:bg-cyan-500/15
                        transition-all
                        duration-300
                        overflow-hidden
                    "
                    >
                        <div
                            className="
                            flex items-center
                            gap-2
                            text-cyan-300
                            text-sm
                            mb-2
                        "
                        >
                            <FaCopy />

                            Código de invitación
                        </div>

                        <div
                            className="
                            flex items-center
                            justify-between
                            gap-3
                        "
                        >
                            <p
                                className="
                                text-xl sm:text-3xl
                                font-black
                                tracking-[0.12em] sm:tracking-[0.2em]
                                truncate
                            "
                            >
                                {league.code}
                            </p>

                            <span
                                className="
                                hidden sm:block
                                text-xs
                                text-cyan-300/70
                                opacity-0
                                group-hover:opacity-100
                                transition
                            "
                            >
                                copiar
                            </span>
                        </div>
                    </button>
                </div>

                {/* ACTIONS */}
                <div
                    className="
                    flex flex-col sm:flex-row
                    gap-4
                    mt-8 sm:mt-10
                    w-full sm:w-auto
                "
                >

                    <button
                        onClick={copyCode}
                        className="
                        inline-flex
                        items-center
                        justify-center
                        gap-3
                        rounded-2xl
                        border border-cyan-400/20
                        bg-cyan-400/10
                        px-6 py-4
                        font-semibold
                        text-cyan-300
                        transition-all
                        duration-300
                        hover:scale-105
                        hover:bg-cyan-400/20
                        hover:cursor-pointer
                        w-full sm:w-auto
                    "
                    >
                        <FaCopy />

                        Copiar código
                    </button>

                    {isOwner ? (
                        <button
                            onClick={onDelete}
                            className="
                            inline-flex
                            items-center
                            justify-center
                            gap-3
                            rounded-2xl
                            border border-red-400/20
                            bg-red-500/10
                            px-6 py-4
                            font-semibold
                            text-red-300
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:bg-red-500/20
                            hover:cursor-pointer
                            w-full sm:w-auto
                        "
                        >
                            <FaTrash />

                            Eliminar liga
                        </button>
                    ) : (
                        <button
                            onClick={onLeave}
                            className="
                            inline-flex
                            items-center
                            justify-center
                            gap-3
                            rounded-2xl
                            border border-white/10
                            bg-white/5
                            px-6 py-4
                            font-semibold
                            text-white
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:bg-white/10
                            hover:cursor-pointer
                            w-full sm:w-auto
                        "
                        >
                            <FaSignOutAlt />

                            Abandonar liga
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}