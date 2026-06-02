import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Stadium from "../../assets/stadium.jpg";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">

      {/* Fondo */}
      <div className="absolute inset-0">
        <img
          src={Stadium}
          alt="Estadio"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/75" />

        {/* Glow */}
        <div className="absolute inset-0 bg-cyan-500/10" />
      </div>

      {/* Contenido */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
                    text-3xl
                    sm:text-4xl
                    md:text-6xl
                    font-black
                    text-white
                    leading-tight
                "
        >
          ¿Tenés lo necesario para ganar el Mundial?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="
                    mt-5 md:mt-6
                    text-base
                    sm:text-lg
                    md:text-xl
                    text-zinc-300
                    max-w-3xl
                    mx-auto
                    leading-relaxed
                "
        >
          Creá tu Pick&apos;em, activá tu Bola de Cristal y competí con tus amigos
          durante todo el Mundial 2026.
        </motion.p>

        {/* Botones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="
                    mt-8 md:mt-10
                    flex
                    flex-col
                    sm:flex-row
                    items-center
                    justify-center
                    gap-4
                "
        >
          <Link
            to="/login"
            className="
                        w-full sm:w-auto
                        rounded-2xl
                        bg-cyan-400
                        px-8
                        py-4
                        text-base md:text-lg
                        font-semibold
                        text-black
                        transition-all duration-300
                        hover:scale-105
                        hover:bg-cyan-300
                    "
          >
            Empezar ahora
          </Link>

          <Link
            to="/leaderboard"
            className="
                        w-full sm:w-auto
                        rounded-2xl
                        border border-white/10
                        bg-white/5
                        backdrop-blur-md
                        px-8
                        py-4
                        text-base md:text-lg
                        font-medium
                        text-white
                        transition-all duration-300
                        hover:bg-white/10
                    "
          >
            Ver leaderboard
          </Link>
        </motion.div>
      </div>
    </section>
  );
}