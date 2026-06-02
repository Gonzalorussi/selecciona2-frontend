import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaMagic,
  FaCrown,
  FaUsers,
} from "react-icons/fa";

import { useState } from "react";

import { becomePro } from "../../services/payments";
import { useAuth } from "../../hooks/useAuth";

export default function PickemHero() {
  const { user } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const handleClick = async () => {
    try {
      setLoading(true);

      await becomePro();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-zinc-950 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20">

      {/* Glow */}
      <div className="absolute inset-0 bg-fuchsia-400/5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-fuchsia-400/20
              bg-fuchsia-400/10
              px-3 sm:px-4
              py-1
              text-xs sm:text-sm
              font-semibold
              text-fuchsia-300
            "
          >
            <FaMagic /> Bola de Cristal
          </span>

          <h1
            className="
              mt-5 sm:mt-6
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-black
              leading-tight
              text-white
            "
          >
            Predecí el futuro
            <br className="hidden sm:block" />
            del Mundial 2026.
          </h1>

          <p
            className="
              mt-5 sm:mt-6
              text-base
              sm:text-lg
              lg:text-xl
              leading-relaxed
              text-zinc-400
              max-w-2xl
            "
          >
            Realizá predicciones especiales antes del inicio del Mundial y obtené puntos extra si acertás.
          </p>

          {/* CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-4">

            <button
              onClick={() => {
                document
                  .getElementById("crystal-ball-questions")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
              className="
                inline-flex
                w-full sm:w-auto
                items-center
                justify-center
                gap-3
                rounded-2xl
                bg-white
                px-5 sm:px-6
                py-3 sm:py-4
                text-sm sm:text-base
                text-black
                font-semibold
                transition-all duration-300
                hover:scale-105
                hover:bg-zinc-200
              "
            >
              <FaUsers />

              Ver preguntas
            </button>

            {/* Usuario NO logueado */}
            {!user && (
              <Link
                to="/login"
                className="
                  inline-flex
                  w-full sm:w-auto
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  border
                  border-yellow-400/20
                  bg-yellow-400/10
                  px-5 sm:px-6
                  py-3 sm:py-4
                  text-sm sm:text-base
                  font-semibold
                  text-yellow-300
                  transition-all duration-300
                  hover:scale-105
                  hover:bg-yellow-400/20
                "
              >
                <FaCrown />

                Iniciar sesión para ser PRO
              </Link>
            )}

            {/* Usuario FREE */}
            {user && !user.isPro && (
              <button
                onClick={handleClick}
                disabled={loading}
                className="
                  inline-flex
                  w-full sm:w-auto
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  border
                  border-yellow-400/20
                  bg-yellow-400/10
                  px-5 sm:px-6
                  py-3 sm:py-4
                  text-sm sm:text-base
                  font-semibold
                  text-yellow-300
                  transition-all duration-300
                  hover:scale-105
                  hover:bg-yellow-400/20
                  hover:cursor-pointer

                  disabled:opacity-50
                  disabled:cursor-not-allowed
                  disabled:hover:scale-100
                "
              >
                <FaCrown />

                {
                  loading
                    ? "Redirigiendo..."
                    : "Convertirme en PRO"
                }
              </button>
            )}

            {/* Usuario PRO */}
            {user?.isPro && (
              <div
                className="
                  inline-flex
                  w-full sm:w-auto
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  border
                  border-fuchsia-400/20
                  bg-fuchsia-400/10
                  px-5 sm:px-6
                  py-3 sm:py-4
                  text-sm sm:text-base
                  font-semibold
                  text-fuchsia-300
                "
              >
                <FaCrown />

                Ya sos PRO 👑
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}