import { motion } from "framer-motion";
import {
    FaTrophy,
    FaChartLine,
    FaBullseye,
    FaCheck,
    FaClock
} from "react-icons/fa";

import useCountUp from "../../hooks/useCountUp";

export default function PickemStats({ user, stats, position, rankingMovement }) {

    const total = useCountUp(stats.total);
    const correct = useCountUp(stats.correct);
    const pending = useCountUp(stats.pending);
    const points = useCountUp(user?.totalPoints || 0);

    const movementColor =
        rankingMovement > 0
            ? "text-green-400"
            : rankingMovement < 0
                ? "text-red-400"
                : "text-zinc-400";

    const movementText =
        rankingMovement > 0
            ? `↑${rankingMovement}`
            : rankingMovement < 0
                ? `↓${Math.abs(rankingMovement)}`
                : "→";

    return (
        <div className="sticky top-20 z-40 w-full border-b border-white/5 bg-zinc-950/80 backdrop-blur">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

                {/* MOBILE */}
                <div className="md:hidden">

                    {/* PRO BADGE */}
                    <div className="flex justify-center mb-4">
                        <span
                            className={`text-xs px-3 py-1 rounded-full font-semibold
                        ${user?.isPro
                                    ? "bg-yellow-400/10 text-yellow-300 border border-yellow-400/20"
                                    : "bg-zinc-800 text-zinc-300 border border-white/10"
                                }`}
                        >
                            {user?.isPro ? "PRO" : "FREE"}
                        </span>
                    </div>

                    {/* GRID */}
                    <div className="grid grid-cols-2 gap-4">

                        {/* PUNTOS */}
                        <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                            <FaTrophy className="text-yellow-400 text-lg" />

                            <div>
                                <p className="text-xs text-zinc-400">
                                    Puntos
                                </p>

                                <p className="text-white font-bold">
                                    {points}
                                </p>
                            </div>
                        </div>

                        {/* PENDIENTES */}
                        <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                            <FaClock className="text-orange-400 text-lg" />

                            <div>
                                <p className="text-xs text-zinc-400">
                                    Pendientes
                                </p>

                                <p className="text-white font-bold">
                                    {pending}
                                </p>                                
                            </div>
                        </div>

                        {/* PICKS */}
                        <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                            <FaBullseye className="text-purple-400 text-lg" />

                            <div>
                                <p className="text-xs text-zinc-400">
                                    Picks
                                </p>

                                <p className="text-white font-bold">
                                    {total}
                                </p>
                            </div>
                        </div>

                        {/* ACIERTOS */}
                        <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                            <FaCheck className="text-green-400 text-lg" />

                            <div>
                                <p className="text-xs text-zinc-400">
                                    Aciertos
                                </p>

                                <p className="text-white font-bold">
                                    {correct}
                                </p>
                            </div>
                        </div>

                        {/* RANKING */}
                        <div className="col-span-2 flex items-center justify-center gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                            <FaChartLine className="text-cyan-400 text-lg" />

                            <div className="text-center">
                                <p className="text-xs text-zinc-400">
                                    Ranking
                                </p>

                                <div className="flex items-center gap-1">
                                    <p className="text-white font-bold">
                                        #{position ?? "-"}
                                    </p>

                                    <span className={`text-xs font-semibold ${movementColor}`}>
                                        {movementText}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* DESKTOP */}
                <div className="hidden md:flex items-center justify-between gap-10">

                    {/* PUNTOS */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3"
                    >
                        <FaTrophy className="text-yellow-400 text-xl" />

                        <div>
                            <p className="text-xs text-zinc-400">
                                Puntos
                            </p>

                            <p className="text-white font-bold text-lg">
                                {points}
                            </p>
                        </div>
                    </motion.div>

                    {/* RANKING */}
                    <div className="flex items-center gap-3">
                        <FaChartLine className="text-cyan-400 text-xl" />

                        <div>
                            <p className="text-xs text-zinc-400">
                                Ranking
                            </p>

                            <div className="flex items-center gap-2">
                                <p className="text-white font-bold text-lg">
                                    #{position ?? "-"}
                                </p>

                                <span className={`text-sm font-semibold ${movementColor}`}>
                                    {movementText}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* PICKS */}
                    <div className="flex items-center gap-3">
                        <FaBullseye className="text-purple-400 text-xl" />

                        <div>
                            <p className="text-xs text-zinc-400">
                                Picks
                            </p>

                            <p className="text-white font-bold text-lg">
                                {total}
                            </p>
                        </div>
                    </div>

                    {/* ACIERTOS */}
                    <div className="flex items-center gap-3">
                        <FaCheck className="text-green-400 text-xl" />

                        <div>
                            <p className="text-xs text-zinc-400">
                                Aciertos
                            </p>

                            <p className="text-white font-bold text-lg">
                                {correct}
                            </p>
                        </div>
                    </div>

                    {/* PENDIENTES */}
                    <div className="flex items-center gap-3">
                        <FaClock className="text-orange-400 text-xl" />

                        <div>
                            <p className="text-xs text-zinc-400">
                                Pendientes
                            </p>

                            <p className="text-white font-bold text-lg">
                                {pending}
                            </p>
                        </div>
                    </div>

                    {/* PRO */}
                    <div className="ml-auto">
                        <span
                            className={`text-xs px-3 py-1 rounded-full font-semibold
                        ${user?.isPro
                                    ? "bg-yellow-400/10 text-yellow-300 border border-yellow-400/20"
                                    : "bg-zinc-800 text-zinc-300 border border-white/10"
                                }`}
                        >
                            {user?.isPro ? "PRO" : "FREE"}
                        </span>
                    </div>

                </div>
            </div>
        </div>
    );
}