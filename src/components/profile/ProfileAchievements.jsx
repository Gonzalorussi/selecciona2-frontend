import {
    FaTrophy,
    FaFire,
    FaBullseye,
    FaFutbol,
    FaCrown,
    FaStar,
} from "react-icons/fa";

export default function ProfileAchievements({
    achievements = [],
}) {

    const iconMap = {
        trophy: {
            icon: <FaTrophy />,
            color:
                "text-yellow-300 bg-yellow-500/10 border-yellow-400/20",
        },

        streak: {
            icon: <FaFire />,
            color:
                "text-orange-300 bg-orange-500/10 border-orange-400/20",
        },

        accuracy: {
            icon: <FaBullseye />,
            color:
                "text-cyan-300 bg-cyan-500/10 border-cyan-400/20",
        },

        picks: {
            icon: <FaFutbol />,
            color:
                "text-green-300 bg-green-500/10 border-green-400/20",
        },

        pro: {
            icon: <FaCrown />,
            color:
                "text-yellow-300 bg-yellow-500/10 border-yellow-400/20",
        },

        default: {
            icon: <FaStar />,
            color:
                "text-purple-300 bg-purple-500/10 border-purple-400/20",
        },
    };

    return (
        <section className="py-12">

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="mb-8">

                    <h2 className="text-3xl font-black text-white">
                        Logros
                    </h2>

                    <p className="mt-2 text-zinc-400">
                        Hitos alcanzados durante el Mundial.
                    </p>

                </div>

                {achievements.length === 0 ? (

                    <div
                        className="
                            rounded-3xl
                            border border-dashed border-white/10
                            p-10
                            text-center
                            text-zinc-500
                        "
                    >
                        Todavía no hay logros para mostrar.
                    </div>

                ) : (

                    <div
                        className="
                            grid
                            grid-cols-1
                            sm:grid-cols-2
                            xl:grid-cols-3
                            gap-5
                        "
                    >

                        {achievements.map((achievement) => {

                            const style =
                                iconMap[
                                    achievement.icon
                                ] || iconMap.default;

                            return (
                                <div
                                    key={achievement.id}
                                    className="
                                        rounded-3xl
                                        border border-white/5
                                        bg-zinc-900/50
                                        backdrop-blur-md
                                        p-6

                                        transition-all
                                        duration-300

                                        hover:-translate-y-1
                                        hover:border-white/10
                                    "
                                >

                                    <div
                                        className={`
                                            h-14
                                            w-14
                                            rounded-2xl
                                            border

                                            flex
                                            items-center
                                            justify-center

                                            text-xl

                                            ${style.color}
                                        `}
                                    >
                                        {style.icon}
                                    </div>

                                    <h3
                                        className="
                                            mt-5
                                            text-xl
                                            font-bold
                                            text-white
                                        "
                                    >
                                        {achievement.title}
                                    </h3>

                                    <p
                                        className="
                                            mt-2
                                            text-zinc-400
                                            leading-relaxed
                                        "
                                    >
                                        {achievement.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                )}

            </div>

        </section>
    );
}