import { FaCrown, FaFire, FaBullseye, FaTrophy } from "react-icons/fa";

export default function ProfileHero({
    user,
}) {
    const accuracy =
        user?.totalPredictions > 0
            ? Math.round(
                (user.correctPredictions /
                    user.totalPredictions) *
                100
            )
            : 0;

    return (
        <section
            className="
                relative
                overflow-hidden
                border-b border-white/5
                bg-zinc-950
                pt-32
                pb-16
            "
        >
            {/* Glow */}
            <div className="absolute inset-0 bg-cyan-500/5" />

            <div
                className="
                    absolute
                    -top-32
                    right-0
                    h-96
                    w-96
                    rounded-full
                    bg-cyan-500/10
                    blur-3xl
                "
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6">

                <div
                    className="
                        flex
                        flex-col
                        items-center
                        text-center
                    "
                >

                    {/* Avatar */}
                    <img
                        src={user.photoURL}
                        alt={user.displayName}
                        className="
                            h-32 w-32
                            md:h-40 md:w-40
                            rounded-full
                            object-cover
                            border-4 border-white/10
                            shadow-2xl
                        "
                    />

                    {/* Name */}
                    <h1
                        className="
                            mt-6
                            text-4xl
                            md:text-6xl
                            font-black
                            text-white
                        "
                    >
                        {user.displayName}
                    </h1>

                    {/* PRO */}
                    {user.isPro && (
                        <div
                            className="
                                mt-4
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                border border-yellow-400/20
                                bg-yellow-400/10
                                px-4 py-2
                                text-sm
                                font-semibold
                                text-yellow-300
                            "
                        >
                            <FaCrown />
                            PRO
                        </div>
                    )}

                    {/* Subtitle */}
                    <p
                        className="
                            mt-4
                            max-w-2xl
                            text-zinc-400
                            text-lg
                        "
                    >
                        Analista del Mundial 2026
                    </p>

                    {/* Stats */}
                    <div
                        className="
                            mt-8
                            flex
                            flex-col
                            gap-4

                            sm:flex-row
                            sm:justify-center
                        "
                    >

                        <div
                            className="
                                rounded-2xl
                                border border-white/10
                                bg-white/[0.03]
                                px-8 py-5
                                min-w-[180px]
                            "
                        >
                            <p className="text-zinc-500 text-sm">
                                Ranking Global
                            </p>

                            <p className="text-3xl font-black text-white mt-2">
                                #{user.position}
                            </p>
                        </div>

                        <div
                            className="
                                rounded-2xl
                                border border-white/10
                                bg-white/[0.03]
                                px-8 py-5
                                min-w-[180px]
                            "
                        >
                            <p className="text-zinc-500 text-sm">
                                Puntos
                            </p>

                            <p className="text-3xl font-black text-green-400 mt-2">
                                {user.totalPoints ?? 0}
                            </p>
                        </div>

                    </div>

                    {/* Badges */}
                    <div
                        className="
                            mt-8
                            flex
                            flex-wrap
                            justify-center
                            gap-3
                        "
                    >

                        <div
                            className="
                                flex items-center gap-2
                                rounded-full
                                border border-white/10
                                bg-white/[0.03]
                                px-4 py-2
                                text-sm
                            "
                        >
                            <FaTrophy className="text-yellow-300" />
                            {user.position <= 10 && "Top 10"}
                            {user.position > 10 && user.position <= 50 && "Top 50"}
                            {user.position > 50 && user.position <= 100 && "Top 100"}
                            {user.position > 100 && `#${user.position ?? "-"}`}
                        </div>

                        <div
                            className="
                                flex items-center gap-2
                                rounded-full
                                border border-white/10
                                bg-white/[0.03]
                                px-4 py-2
                                text-sm
                            "
                        >
                            <FaBullseye className="text-cyan-300" />
                            {accuracy}% aciertos
                        </div>

                        <div
                            className="
                                flex items-center gap-2
                                rounded-full
                                border border-white/10
                                bg-white/[0.03]
                                px-4 py-2
                                text-sm
                            "
                        >
                            <FaFire className="text-orange-300" />
                            Racha {user.streak ?? 0}
                        </div>

                        <div
                            className="
                                flex items-center gap-2
                                rounded-full
                                border border-white/10
                                bg-white/[0.03]
                                px-4 py-2
                                text-sm
                            "
                        >
                            ⚽ {user.totalPredictions ?? 0} picks
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}