import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaCrown, FaCheckCircle, FaSpinner } from "react-icons/fa";
import { motion } from "framer-motion";
import * as confetti from "canvas-confetti";
import { useSyncUser } from "../hooks/useSyncUser";

export default function PaymentSuccess() {
    const { sync } = useSyncUser();

    const [loading, setLoading] = useState(true);
    const [isPro, setIsPro] = useState(false);
    const [showGoal, setShowGoal] = useState(false);

    useEffect(() => {
        const run = async () => {
            try {
                const user = await sync();

                setIsPro(!!user?.isPro);
                console.log("SYNC RESULT:", user);
            } catch (err) {
                console.error(err);
                setIsPro(false);
            } finally {
                setLoading(false);
            }
        };

        run();
    }, [sync]);

    useEffect(() => {
        if (loading) return;
        if (!isPro) return;

        const t = setTimeout(() => {
            confetti.default({
                particleCount: 200,
                spread: 90,
                origin: { y: 0.6 },
            });
        }, 300);

        const g = setTimeout(() => {
            setShowGoal(true);
        }, 900);

        return () => {
            clearTimeout(t);
            clearTimeout(g);
        };
    }, [loading, isPro]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4 relative overflow-hidden">

            {/* ⚽ GOL OVERLAY */}
            {showGoal && (
                <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
                    <h1 className="text-6xl sm:text-8xl font-black text-white animate-pulse">
                        GOOOOOL ⚽🔥
                    </h1>
                </div>
            )}

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 text-center"
            >

                {/* ICON */}
                <div className="flex justify-center">
                    <div
                        className={`h-16 w-16 rounded-2xl border flex items-center justify-center ${loading
                                ? "bg-yellow-500/10 border-yellow-400/20 text-yellow-300"
                                : isPro
                                    ? "bg-green-500/10 border-green-400/20 text-green-300"
                                    : "bg-red-500/10 border-red-400/20 text-red-300"
                            }`}
                    >
                        {loading ? (
                            <FaSpinner className="animate-spin" />
                        ) : isPro ? (
                            <FaCheckCircle size={26} />
                        ) : (
                            <FaCrown size={26} />
                        )}
                    </div>
                </div>

                {/* TITLE */}
                <h1 className="mt-6 text-3xl font-black text-white">
                    {loading
                        ? "Confirmando pago..."
                        : isPro
                            ? "¡Sos PRO!"
                            : "Pago procesado"}
                </h1>

                {/* TEXT */}
                <p className="mt-4 text-zinc-400 leading-relaxed">
                    {loading
                        ? "Estamos sincronizando tu cuenta con MercadoPago."
                        : isPro
                            ? "Ya tenés acceso completo 👑"
                            : "Estamos verificando tu estado."}
                </p>

                {/* ACTIONS */}
                {!loading && (
                    <div className="mt-8 flex flex-col gap-3">
                        <Link
                            to="/pickem"
                            className="rounded-2xl bg-white px-5 py-3 font-semibold text-black hover:scale-105 transition"
                        >
                            Ir al Pick'em
                        </Link>

                        <Link
                            to="/"
                            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white hover:bg-white/10 transition"
                        >
                            Volver al inicio
                        </Link>
                    </div>
                )}
            </motion.div>
        </div>
    );
}