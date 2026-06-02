import {
    FaTrophy,
    FaChartLine,
    FaBullseye,
    FaTimes,
    FaFutbol,
    FaFire,
} from "react-icons/fa";

export default function ProfileStats({ stats }) {

    const incorrect =
        stats.totalPredictions -
        stats.correctPredictions;

    const accuracy =
        stats.totalPredictions > 0
            ? Math.round(
                (stats.correctPredictions /
                    stats.totalPredictions) *
                100
            )
            : 0;

    const cards = [
        {
            label: "Puntos",
            value: stats.totalPoints,
            icon: <FaTrophy />,
            color: "text-yellow-400",
        },
        {
            label: "Ranking",
            value: `#${stats.position}`,
            icon: <FaChartLine />,
            color: "text-cyan-400",
        },
        {
            label: "Picks",
            value: stats.totalPredictions,
            icon: <FaFutbol />,
            color: "text-blue-400",
        },
        {
            label: "Aciertos",
            value: stats.correctPredictions,
            icon: <FaBullseye />,
            color: "text-green-400",
        },
        {
            label: "Fallos",
            value: incorrect,
            icon: <FaTimes />,
            color: "text-red-400",
        },
        {
            label: "Efectividad",
            value: `${accuracy}%`,
            icon: <FaFire />,
            color: "text-orange-400",
        },
    ];

    return (
        <section className="py-12">

            <div className="max-w-7xl mx-auto px-6">

                <div className="mb-8">
                    <h2 className="text-3xl font-black text-white">
                        Estadísticas
                    </h2>

                    <p className="mt-2 text-zinc-400">
                        Rendimiento general durante el Mundial.
                    </p>
                </div>

                <div
                    className="
                        grid
                        grid-cols-2
                        lg:grid-cols-3
                        xl:grid-cols-6
                        gap-4
                    "
                >

                    {cards.map((card) => (
                        <div
                            key={card.label}
                            className="
                                rounded-3xl
                                border border-white/5
                                bg-zinc-900/50
                                backdrop-blur-md
                                p-5

                                transition-all
                                duration-300

                                hover:border-white/10
                                hover:-translate-y-1
                            "
                        >

                            <div
                                className={`
                                    text-xl mb-4
                                    ${card.color}
                                `}
                            >
                                {card.icon}
                            </div>

                            <p className="text-zinc-500 text-sm">
                                {card.label}
                            </p>

                            <p
                                className="
                                    mt-2
                                    text-3xl
                                    font-black
                                    text-white
                                "
                            >
                                {card.value}
                            </p>

                        </div>
                    ))}

                </div>
            </div>

        </section>
    );
}