import {
    FaFire,
    FaArrowUp,
    FaBullseye,
    FaStar,
    FaCheck,
    FaSkullCrossbones,
    FaFutbol,
} from "react-icons/fa";

export default function LeagueActivityFeed({
    activities = [],
}) {

    function getActivityStyles(type) {
        switch (type) {
            case "created":
                return {
                    icon: (
                        <FaFutbol className="text-yellow-300" />
                    ),
                    container:
                        "bg-yellow-500/10 border-yellow-400/20",
                };

            case "points":
                return {
                    icon: (
                        <FaFire className="text-orange-300" />
                    ),
                    container:
                        "bg-orange-500/10 border-orange-400/20",
                };

            case "rank_up":
                return {
                    icon: (
                        <FaArrowUp className="text-cyan-300" />
                    ),
                    container:
                        "bg-cyan-500/10 border-cyan-400/20",
                };

            case "streak":
                return {
                    icon: (
                        <FaBullseye className="text-purple-300" />
                    ),
                    container:
                        "bg-purple-500/10 border-purple-400/20",
                };

            case "joined":
                return {
                    icon: (
                        <FaCheck className="text-green-300" />
                    ),
                    container:
                        "bg-green-500/10 border-green-400/20",
                };

            case "left":
                return {
                    icon: (
                        <FaSkullCrossbones className="text-red-300" />
                    ),
                    container:
                        "bg-red-500/10 border-red-400/20",
                };

            default:
                return {
                    icon: (
                        <FaStar className="text-yellow-300" />
                    ),
                    container:
                        "bg-yellow-500/10 border-yellow-400/20",
                };
        }
    }

    function formatTime(timestamp) {
        if (!timestamp) return "";

        const now = Date.now();

        const activityTime =
            timestamp.seconds * 1000;

        const diff = Math.floor(
            (now - activityTime) / 1000
        );

        if (diff < 60) {
            return "hace unos segundos";
        }

        if (diff < 3600) {
            return `hace ${Math.floor(diff / 60)} min`;
        }

        if (diff < 86400) {
            return `hace ${Math.floor(diff / 3600)}h`;
        }

        return `hace ${Math.floor(diff / 86400)}d`;
    }

    return (
        <section className="space-y-6 pb-16 md:pb-20">

            {/* TITLE */}
            <div className="
            flex flex-col sm:flex-row
            sm:items-center
            sm:justify-between
            gap-2 sm:gap-4
        ">
                <h2 className="text-2xl md:text-3xl font-black">
                    Actividad 🔥
                </h2>

                <span className="text-zinc-500 text-sm">
                    Últimos movimientos
                </span>
            </div>

            {/* FEED */}
            <div className="
            relative
            bg-zinc-900/60
            border border-white/5
            rounded-2xl md:rounded-3xl
            overflow-hidden
            p-3 sm:p-4 md:p-6
        ">

                {activities.length === 0 ? (

                    <div className="
                    flex flex-col
                    items-center
                    justify-center
                    text-center
                    py-12 md:py-16
                    px-4
                ">
                        <div className="text-4xl md:text-5xl mb-4">
                            🔥
                        </div>

                        <h3 className="text-lg md:text-xl font-bold mb-2">
                            Todavía no hay actividad
                        </h3>

                        <p className="
                        text-zinc-500
                        max-w-sm
                        leading-relaxed
                        text-sm md:text-base
                    ">
                            Cuando los miembros empiecen
                            a sumar puntos, la actividad
                            aparecerá acá.
                        </p>
                    </div>

                ) : (

                    <div className="relative">

                        {/* timeline */}
                        <div className="
                        absolute
                        left-5 sm:left-6
                        top-0
                        bottom-0
                        w-px
                        bg-white/5
                    " />

                        <div className="space-y-3 md:space-y-4">

                            {activities.map((activity) => {

                                const styles =
                                    getActivityStyles(
                                        activity.type
                                    );

                                return (
                                    <div
                                        key={activity.id}
                                        className="
                                        relative
                                        flex flex-col
                                        md:flex-row
                                        md:items-center
                                        justify-between
                                        gap-3 md:gap-4
                                        rounded-2xl
                                        border
                                        border-transparent
                                        bg-white/[0.02]
                                        hover:bg-white/[0.04]
                                        hover:border-white/5
                                        transition-all
                                        duration-300
                                        p-4 md:p-5
                                    "
                                    >

                                        {/* LEFT */}
                                        <div className="
                                        flex items-start
                                        gap-3 md:gap-4
                                        relative z-10
                                        min-w-0
                                        flex-1
                                    ">

                                            {/* icon */}
                                            <div
                                                className={`
                                                w-10 h-10
                                                md:w-12 md:h-12
                                                shrink-0
                                                rounded-full
                                                flex items-center
                                                justify-center
                                                backdrop-blur-md
                                                border
                                                ${styles.container}
                                            `}
                                            >
                                                {styles.icon}
                                            </div>

                                            {/* content */}
                                            <div className="min-w-0 flex-1">

                                                <div className="
                                                flex items-start
                                                gap-3
                                                min-w-0
                                            ">
                                                    <img
                                                        src={
                                                            activity.photoURL
                                                        }
                                                        alt={
                                                            activity.displayName
                                                        }
                                                        className="
                                                        w-8 h-8
                                                        md:w-9 md:h-9
                                                        rounded-full
                                                        object-cover
                                                        shrink-0
                                                    "
                                                    />

                                                    <div className="min-w-0">
                                                        <p className="
                                                        text-sm md:text-base
                                                        leading-relaxed
                                                        break-words
                                                    ">
                                                            <span className="
                                                            font-bold
                                                            text-white
                                                        ">
                                                                {
                                                                    activity.displayName
                                                                }
                                                            </span>

                                                            <span className="
                                                            text-zinc-400
                                                            ml-2
                                                        ">
                                                                {
                                                                    activity.message
                                                                }
                                                            </span>
                                                        </p>

                                                        {/* TIME MOBILE */}
                                                        <p className="
                                                        md:hidden
                                                        mt-2
                                                        text-xs
                                                        text-zinc-500
                                                    ">
                                                            {formatTime(
                                                                activity.createdAt
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* TIME DESKTOP */}
                                        <div className="
                                        hidden md:block
                                        text-sm
                                        text-zinc-500
                                        whitespace-nowrap
                                        shrink-0
                                    ">
                                            {formatTime(
                                                activity.createdAt
                                            )}
                                        </div>
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}