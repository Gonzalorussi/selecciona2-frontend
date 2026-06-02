import {
    FaBullseye,
    FaCheck,
    FaTimes,
    FaFire,
} from "react-icons/fa";

export default function ProfilePerformance({
    stats,
}) {

    const total =
        stats?.totalPredictions || 0;

    const correct =
        stats?.correctPredictions || 0;

    const incorrect =
        Math.max(total - correct, 0);

    const accuracy =
        total > 0
            ? Math.round(
                (correct / total) * 100
            )
            : 0;

    return (
        <section className="py-12">

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="mb-8">

                    <h2 className="text-3xl font-black text-white">
                        Rendimiento
                    </h2>

                    <p className="mt-2 text-zinc-400">
                        Cómo viene jugando durante el Mundial.
                    </p>

                </div>

                <div
                    className="
                        grid
                        grid-cols-1
                        lg:grid-cols-3
                        gap-6
                    "
                >

                    {/* Accuracy */}
                    <div
                        className="
                            lg:col-span-2

                            rounded-3xl
                            border border-white/5
                            bg-zinc-900/50
                            backdrop-blur-md
                            p-8
                        "
                    >

                        <div className="flex items-center gap-3 mb-6">

                            <FaBullseye className="text-cyan-400 text-xl" />

                            <h3 className="text-xl font-bold">
                                Efectividad
                            </h3>

                        </div>

                        <div className="flex items-end gap-3">

                            <span
                                className="
                                    text-6xl
                                    font-black
                                    text-white
                                "
                            >
                                {accuracy}
                            </span>

                            <span
                                className="
                                    text-2xl
                                    text-zinc-400
                                    pb-2
                                "
                            >
                                %
                            </span>

                        </div>

                        {/* Progress */}
                        <div
                            className="
                                mt-6
                                h-4
                                rounded-full
                                overflow-hidden
                                bg-zinc-800
                            "
                        >

                            <div
                                className="
                                    h-full
                                    rounded-full
                                    bg-cyan-400
                                    transition-all
                                    duration-700
                                "
                                style={{
                                    width: `${accuracy}%`,
                                }}
                            />

                        </div>

                        {/* Numbers */}
                        <div
                            className="
                                mt-8
                                grid
                                grid-cols-2
                                gap-4
                            "
                        >

                            <div
                                className="
                                    rounded-2xl
                                    bg-green-500/10
                                    border border-green-400/20
                                    p-4
                                "
                            >
                                <div className="flex items-center gap-2 text-green-300">
                                    <FaCheck />
                                    Aciertos
                                </div>

                                <p className="mt-2 text-3xl font-black">
                                    {correct}
                                </p>
                            </div>

                            <div
                                className="
                                    rounded-2xl
                                    bg-red-500/10
                                    border border-red-400/20
                                    p-4
                                "
                            >
                                <div className="flex items-center gap-2 text-red-300">
                                    <FaTimes />
                                    Fallos
                                </div>

                                <p className="mt-2 text-3xl font-black">
                                    {incorrect}
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Side Stats */}
                    <div
                        className="
                            flex
                            flex-col
                            gap-6
                        "
                    >

                        <div
                            className="
                                rounded-3xl
                                border border-white/5
                                bg-zinc-900/50
                                p-6
                            "
                        >

                            <div className="flex items-center gap-3">

                                <FaFire className="text-orange-400" />

                                <h3 className="font-bold">
                                    Mejor racha
                                </h3>

                            </div>

                            <p
                                className="
                                    mt-4
                                    text-5xl
                                    font-black
                                    text-orange-300
                                "
                            >
                                {stats.bestStreak || 0}
                            </p>

                            <p className="text-zinc-500 mt-2">
                                aciertos seguidos
                            </p>

                        </div>

                        <div
                            className="
                                rounded-3xl
                                border border-white/5
                                bg-zinc-900/50
                                p-6
                            "
                        >

                            <h3 className="font-bold">
                                Predicciones
                            </h3>

                            <p
                                className="
                                    mt-4
                                    text-5xl
                                    font-black
                                    text-cyan-300
                                "
                            >
                                {total}
                            </p>

                            <p className="text-zinc-500 mt-2">
                                partidos analizados
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}