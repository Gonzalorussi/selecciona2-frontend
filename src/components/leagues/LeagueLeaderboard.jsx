import {
    FaCrown,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import { auth } from "../../services/firebase";

export default function LeagueLeaderboard({
    members = [],
}) {
    const topThree = members.slice(0, 3);
    const rest = members.slice(3);

    function getPodiumStyles(index) {
        switch (index) {
            case 0:
                return {
                    container:
                        "border-yellow-400/30 bg-yellow-500/10 md:-translate-y-6",
                    medal: "🥇",
                    cardHeight:
                        "min-h-[360px]",
                    avatar:
                        "w-28 h-28 sm:w-32 sm:h-32",
                    points:
                        "text-4xl",
                };

            case 1:
                return {
                    container:
                        "border-zinc-400/20 bg-zinc-500/10",
                    medal: "🥈",
                    cardHeight:
                        "min-h-[300px]",
                    avatar:
                        "w-20 h-20 sm:w-24 sm:h-24",
                    points:
                        "text-3xl",
                };

            case 2:
                return {
                    container:
                        "border-orange-400/20 bg-orange-500/10 md:translate-y-4",
                    medal: "🥉",
                    cardHeight:
                        "min-h-[280px]",
                    avatar:
                        "w-20 h-20 sm:w-24 sm:h-24",
                    points:
                        "text-3xl",
                };

            default:
                return {};
        }
    }

    return (
        <section className="space-y-8">

            {/* TITLE */}
            <div className="
                    flex flex-col sm:flex-row
                    sm:items-center
                    justify-between
                    gap-2 sm:gap-4
                "
            >
                <h2 className="text-2xl sm:text-3xl font-black">
                    Leaderboard 🏆
                </h2>

                <span className="text-zinc-500 text-sm whitespace-nowrap">
                    {members.length} participantes
                </span>
            </div>

            {/* PODIUM */}
            {topThree.length > 0 && (
                <div className="
                    px-0 sm:px-4 md:px-6
                    flex flex-col
                    md:grid md:grid-cols-3
                    gap-6
                    items-stretch md:items-end
                ">
                    {topThree.map((member, index) => {
                        const styles =
                            getPodiumStyles(index);

                        const isCurrentUser =
                            member.uid ===
                            auth.currentUser?.uid;

                        return (
                            <Link
                                key={member.uid}
                                to={`/profile/${member.uid}`}
                                className={`
                                    relative
                                    w-full
                                    overflow-hidden
                                    rounded-3xl
                                    border
                                    p-5 sm:p-6
                                    flex flex-col
                                    items-center
                                    justify-center
                                    text-center
                                    transition-all
                                    duration-300
                                    min-w-0
                                    hover:scale-[1.02]
                                    hover:border-cyan-400/20
                                    cursor-pointer
                                    ${styles.container}
                                    ${styles.cardHeight}

                                    ${isCurrentUser
                                        ? `
                                            ring-2
                                            ring-cyan-400/40
                                            shadow-2xl
                                            shadow-cyan-500/20
                                        `
                                        : ""
                                    }
                                `}
                            >
                                {/* current user badge */}
                                {isCurrentUser && (
                                    <div className="
                                        absolute
                                        top-3 sm:top-4
                                        left-3 sm:left-3
                                        px-2.5 py-1
                                        rounded-full
                                        text-xs
                                        font-bold
                                        bg-cyan-400
                                        text-black
                                    ">
                                        VOS
                                    </div>
                                )}

                                {/* crown */}
                                {index === 0 && (
                                    <FaCrown className="
                                        absolute
                                        top-4 right-4
                                        text-yellow-300
                                        text-xl sm:text-2xl
                                    " />
                                )}

                                {/* medal */}
                                <div className="text-3xl sm:text-4xl mb-4">
                                    {styles.medal}
                                </div>

                                {/* avatar */}
                                <img
                                    src={member.photoURL}
                                    alt={
                                        member.displayName
                                    }
                                    className={`
                                        ${styles.avatar}
                                        rounded-full
                                        object-cover
                                        border-4
                                        border-white/10
                                        shadow-2xl
                                        mb-4
                                        shrink-0
                                    `}
                                />

                                {/* name */}
                                <h3 className="
                                    text-base sm:text-lg md:text-xl
                                    font-bold
                                    truncate
                                    w-full
                                ">
                                    {
                                        member.displayName
                                    }
                                </h3>

                                {/* points */}
                                <p className={`
                                    ${styles.points}
                                    font-black
                                    mt-3
                                    w-full
                                    text-center
                                    break-words
                                `}>
                                    {
                                        member.totalPoints
                                    }
                                </p>

                                <p className="text-zinc-400 text-sm">
                                    puntos
                                </p>

                                {/* diff */}
                                {index > 0 && (
                                    <p className="
                                        text-xs
                                        text-zinc-500
                                        mt-2
                                    ">
                                        -
                                        {
                                            topThree[index - 1]
                                                .totalPoints -
                                            member.totalPoints
                                        }
                                        pts del puesto superior
                                    </p>
                                )}
                            </Link>
                        );
                    })}
                </div>
            )}

            {/* REST */}
            <div className="
                bg-zinc-900/60
                border border-white/5
                rounded-3xl
                overflow-hidden
            ">
                <div className="divide-y divide-white/5">

                    {rest.map((member, index) => {
                        const isCurrentUser =
                            member.uid ===
                            auth.currentUser?.uid;

                        return (
                            <Link
                                key={member.uid}
                                to={`/profile/${member.uid}`}
                                className={`
                                    group
                                    flex items-center
                                    justify-between
                                    gap-3 sm:gap-4
                                    px-3 sm:px-4 md:px-6
                                    py-4
                                    transition
                                    min-w-0
                                    cursor-pointer

                                    ${isCurrentUser
                                        ? `
                                            bg-cyan-500/10
                                            border-l-4
                                            border-cyan-400
                                        `
                                        : `
                                            hover:bg-white/5
                                            hover:border-cyan-400/10
                                        `
                                    }
                                `}
                            >
                                {/* left */}
                                <div className="
                                    flex items-center
                                    gap-3 md:gap-4
                                    min-w-0
                                    flex-1
                                ">
                                    <span className="
                                        w-8 sm:w-10
                                        shrink-0
                                        text-zinc-500
                                        font-bold
                                    ">
                                        #{index + 4}
                                    </span>

                                    <img
                                        src={member.photoURL}
                                        alt={
                                            member.displayName
                                        }
                                        className="
                                            w-10 h-10
                                            md:w-12 md:h-12
                                            rounded-full
                                            object-cover
                                            shrink-0
                                        "
                                    />

                                    <div className="min-w-0">
                                        <div className="
                                            flex items-center
                                            gap-2
                                            min-w-0
                                        ">
                                            <p className="
                                                font-semibold
                                                truncate
                                            ">
                                                {
                                                    member.displayName
                                                }
                                            </p>

                                            {isCurrentUser && (
                                                <span className="
                                                    text-[10px]
                                                    font-bold
                                                    px-2.5 py-1
                                                    rounded-full
                                                    bg-cyan-400
                                                    text-black
                                                    shrink-0
                                                ">
                                                    VOS
                                                </span>
                                            )}
                                        </div>

                                        <p className="
                                            hidden sm:block text-zinc-500 text-sm
                                        ">
                                            Participante
                                        </p>
                                    </div>
                                </div>

                                {/* points */}
                                <div className="
                                    text-right
                                    shrink-0
                                ">
                                    <p className="
                                        text-lg sm:text-xl md:text-2xl
                                        font-bold
                                    ">
                                        {
                                            member.totalPoints
                                        }
                                    </p>

                                    <p className="
                                        text-zinc-500 text-sm
                                    ">
                                        pts
                                    </p>
                                </div>
                            </Link>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}