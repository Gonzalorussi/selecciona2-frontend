import { Link } from "react-router-dom";
import {
    FaUsers,
    FaTrophy,
    FaArrowRight,
} from "react-icons/fa";

export default function ProfileLeagues({
    leagues = [],
}) {

    return (
        <section className="py-12">

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="mb-8">

                    <h2 className="text-3xl font-black text-white">
                        Ligas
                    </h2>

                    <p className="mt-2 text-zinc-400">
                        Competiciones donde participa.
                    </p>

                </div>

                {leagues.length === 0 ? (

                    <div
                        className="
                            rounded-3xl
                            border border-dashed border-white/10
                            p-10
                            text-center
                            text-zinc-500
                        "
                    >
                        Este usuario todavía no participa
                        en ninguna liga.
                    </div>

                ) : (

                    <div
                        className="
                            grid
                            grid-cols-1
                            md:grid-cols-2
                            xl:grid-cols-3
                            gap-6
                        "
                    >

                        {leagues.map((league) => (

                            <Link
                                key={league.id}
                                to={`/ligas/${league.id}`}
                                className="
                                    group
                                    overflow-hidden
                                    rounded-3xl
                                    border border-white/5
                                    bg-zinc-900/50

                                    transition-all
                                    duration-300

                                    hover:border-white/10
                                    hover:-translate-y-1
                                "
                            >

                                {/* Cover */}
                                <div className="relative h-40">

                                    <img
                                        src={
                                            league.imageUrl ||
                                            "https://placehold.co/600x400/18181b/ffffff?text=Liga"
                                        }
                                        alt={league.name}
                                        className="
                                            h-full
                                            w-full
                                            object-cover

                                            transition-transform
                                            duration-500

                                            group-hover:scale-105
                                        "
                                    />

                                    <div className="
                                        absolute inset-0
                                        bg-gradient-to-t
                                        from-zinc-950
                                        via-zinc-950/40
                                        to-transparent
                                    " />

                                </div>

                                {/* Content */}
                                <div className="p-6">

                                    <h3
                                        className="
                                            text-xl
                                            font-bold
                                            text-white
                                            line-clamp-1
                                        "
                                    >
                                        {league.name}
                                    </h3>

                                    <div
                                        className="
                                            mt-5
                                            flex
                                            items-center
                                            justify-between
                                        "
                                    >

                                        <div className="space-y-2">

                                            <div
                                                className="
                                                    flex items-center
                                                    gap-2
                                                    text-zinc-400
                                                    text-sm
                                                "
                                            >
                                                <FaUsers />

                                                {league.membersCount || 0} miembros
                                            </div>

                                            {league.position && (
                                                <div
                                                    className="
                                                        flex items-center
                                                        gap-2
                                                        text-yellow-300
                                                        text-sm
                                                        font-semibold
                                                    "
                                                >
                                                    <FaTrophy />

                                                    Puesto #{league.position}
                                                </div>
                                            )}

                                        </div>

                                        <div
                                            className="
                                                rounded-xl
                                                bg-white/5
                                                p-3

                                                transition
                                                group-hover:bg-white/10
                                            "
                                        >
                                            <FaArrowRight />
                                        </div>

                                    </div>

                                </div>

                            </Link>

                        ))}

                    </div>

                )}

            </div>

        </section>
    );
}