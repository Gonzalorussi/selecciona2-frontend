import Heroimg from "../../assets/hero1.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden">
            {/* Imagen */}
            <img
                src={Heroimg}
                alt="Hinchas argentinos"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/80" />

            {/* Contenido */}
            <div className="relative z-10 min-h-screen flex h-full items-center px-4 sm:px-6 md:px-12 lg:px-16 pt-24 sm:pt-28">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl pb-10 sm:pb-0"
                >
                    <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs sm:text-sm text-white backdrop-blur-sm">
                        Mundial 2026
                    </span>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] text-white">
                        Selecciona2
                    </h1>

                    <p className="mt-6 text-base sm:text-lg md:text-xl lg:text-2xl text-zinc-200 leading-relaxed">
                        El Pick'em definitivo del Mundial.
                        <br />
                        Predecí resultados, sumá puntos y demostrales a todos cuánto sabes
                        de fútbol.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4">
                        <Link
                            to="/login"
                            className="
                                w-full sm:w-auto
                                text-center
                                rounded-2xl
                                bg-white
                                px-6
                                py-3
                                font-bold
                                text-black
                                transition-all duration-300 ease-out
                                hover:scale-105
                                hover:bg-zinc-200
                            "
                        >
                            Empezar ahora
                        </Link>

                        <button
                            onClick={() => {
                                document
                                    .getElementById("how-it-works")
                                    ?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start",
                                    });
                            }}
                            className="
                                w-auto sm:w-auto
                                text-center
                                rounded-2xl
                                border
                                border-white/30
                                bg-white/10
                                px-6
                                py-3
                                font-semibold
                                text-white
                                backdrop-blur-sm
                                transition-all duration-300 ease-out
                                hover:bg-white/20
                            "
                        >
                            Ver cómo funciona
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}