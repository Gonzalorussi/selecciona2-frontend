import {
    FaArrowUp,
    FaArrowDown,
    FaMinus,
} from "react-icons/fa";

export default function ProfileRankingHistory({
    history = [],
}) {

    if (!history.length) {
        return (
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-6">

                    <h2 className="text-3xl font-black mb-8">
                        Evolución
                    </h2>

                    <div
                        className="
                            rounded-3xl
                            border border-dashed border-white/10
                            p-10
                            text-center
                            text-zinc-500
                        "
                    >
                        Todavía no hay historial disponible.
                    </div>

                </div>
            </section>
        );
    }

    return (
        <section className="py-12">

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="mb-8">

                    <h2 className="text-3xl font-black">
                        Evolución
                    </h2>

                    <p className="mt-2 text-zinc-400">
                        Progreso en el ranking global.
                    </p>

                </div>

                <div
                    className="
                        rounded-3xl
                        border border-white/5
                        bg-zinc-900/50
                        backdrop-blur-md
                        p-6 md:p-8
                    "
                >

                    <div className="space-y-8">

                        {history.map(
                            (entry, index) => {

                                const previous =
                                    history[index - 1];

                                let movement = 0;

                                if (previous) {
                                    movement =
                                        previous.position -
                                        entry.position;
                                }

                                return (
                                    <div
                                        key={index}
                                        className="
                                            flex
                                            gap-4
                                        "
                                    >

                                        {/* Timeline */}
                                        <div
                                            className="
                                                flex
                                                flex-col
                                                items-center
                                            "
                                        >

                                            <div
                                                className="
                                                    w-4 h-4
                                                    rounded-full
                                                    bg-cyan-400
                                                "
                                            />

                                            {index !==
                                                history.length - 1 && (
                                                <div
                                                    className="
                                                        w-px
                                                        flex-1
                                                        bg-white/10
                                                        mt-2
                                                    "
                                                />
                                            )}

                                        </div>

                                        {/* Content */}
                                        <div
                                            className="
                                                flex-1
                                                pb-8
                                            "
                                        >

                                            <div
                                                className="
                                                    flex
                                                    flex-col
                                                    md:flex-row
                                                    md:items-center
                                                    md:justify-between
                                                    gap-3
                                                "
                                            >

                                                <div>

                                                    <p
                                                        className="
                                                            text-zinc-500
                                                            text-sm
                                                        "
                                                    >
                                                        {entry.date}
                                                    </p>

                                                    <h3
                                                        className="
                                                            text-2xl
                                                            font-black
                                                        "
                                                    >
                                                        #{entry.position}
                                                    </h3>

                                                </div>

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-4
                                                    "
                                                >

                                                    <div>
                                                        <p className="text-zinc-500 text-sm">
                                                            Puntos
                                                        </p>

                                                        <p className="font-bold">
                                                            {entry.points}
                                                        </p>
                                                    </div>

                                                    {index > 0 && (
                                                        <div
                                                            className="
                                                                flex
                                                                items-center
                                                                gap-2
                                                            "
                                                        >

                                                            {movement > 0 && (
                                                                <>
                                                                    <FaArrowUp className="text-green-400" />
                                                                    <span className="text-green-400 font-bold">
                                                                        +{movement}
                                                                    </span>
                                                                </>
                                                            )}

                                                            {movement < 0 && (
                                                                <>
                                                                    <FaArrowDown className="text-red-400" />
                                                                    <span className="text-red-400 font-bold">
                                                                        {movement}
                                                                    </span>
                                                                </>
                                                            )}

                                                            {movement === 0 && (
                                                                <>
                                                                    <FaMinus className="text-zinc-500" />
                                                                    <span className="text-zinc-500">
                                                                        0
                                                                    </span>
                                                                </>
                                                            )}

                                                        </div>
                                                    )}

                                                </div>

                                            </div>

                                        </div>

                                    </div>
                                );
                            }
                        )}

                    </div>

                </div>

            </div>

        </section>
    );
}