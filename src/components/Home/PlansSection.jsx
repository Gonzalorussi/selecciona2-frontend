import {
  FaCheck,
  FaCrown,
  FaMagic,
  FaFutbol,
} from "react-icons/fa";

import { useState } from "react";
import { Link } from "react-router-dom";

import { becomePro } from "../../services/payments";
import { useAuth } from "../../hooks/useAuth";

export default function PlansSection() {
  const { user } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const freeFeatures = [
    "Predicciones de partidos",
    "Rankings globales",
    "Ligas con amigos",
    "Seguimiento en vivo",
  ];

  const proFeatures = [
    "Bola de Cristal",
    "Predicciones de resultados exactos",
    "Desafíos especiales",
    "Insignia PRO",
    "Estadísticas de partidos",
  ];

  const handleClick = async () => {
    try {
      setLoading(true);

      await becomePro();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-zinc-950 py-20 md:py-28">

      {/* Glow fondo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_40%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-14 md:mb-16">
          <p className="text-cyan-400 font-semibold uppercase tracking-[0.2em] md:tracking-[0.25em] text-xs sm:text-sm">
            Modo de juego
          </p>

          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            Elegí cómo querés jugar el Mundial
          </h2>

          <p className="mt-5 md:mt-6 max-w-3xl mx-auto text-base md:text-lg text-zinc-400 leading-relaxed">
            Competí gratis con tus amigos o desbloqueá funciones PRO
            para llevar tus predicciones al siguiente nivel.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">

          {/* FREE */}
          <div
            className="
              rounded-3xl
              border border-white/5
              bg-zinc-900/70
              backdrop-blur-md
              p-6 sm:p-8 md:p-10
            "
          >
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="rounded-2xl bg-white/5 p-3">
                <FaFutbol className="text-xl md:text-2xl text-zinc-200" />
              </div>

              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-zinc-500">
                  Plan
                </p>

                <h3 className="text-2xl md:text-3xl font-black text-white">
                  FREE
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6 md:mb-8">
              Todo lo necesario para competir durante el Mundial
              y demostrar quién sabe realmente de fútbol.
            </p>

            <div className="space-y-4">
              {freeFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4"
                >
                  <div className="rounded-full bg-white/5 p-2 mt-0.5">
                    <FaCheck className="text-sm text-zinc-300" />
                  </div>

                  <span className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to={user ? "/pickem" : "/login"}
              className="
                mt-8 md:mt-10
                inline-flex
                w-full sm:w-auto
                items-center
                justify-center
                rounded-2xl
                border border-white/10
                bg-white/5
                px-6
                py-3
                font-semibold
                text-white
                transition-all duration-300
                hover:bg-white/10
              "
            >
              {
                user
                  ? "Ir al Pick'em"
                  : "Jugar gratis"
              }
            </Link>
          </div>

          {/* PRO */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border border-cyan-400/20
              bg-cyan-500/10
              backdrop-blur-md
              p-6 sm:p-8 md:p-10
              shadow-[0_0_50px_rgba(34,211,238,0.08)]
            "
          >

            {/* Glow */}
            <div className="absolute -top-24 right-0 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

            {/* Badge */}
            <div
              className="
                mb-6 md:mb-8
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-yellow-400
                px-4
                py-2
                text-[11px] md:text-xs
                font-bold
                uppercase
                tracking-[0.2em]
                text-black
              "
            >
              <FaCrown className="text-xs" />
              PRO
            </div>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="rounded-2xl bg-cyan-400/10 p-3 border border-cyan-400/20">
                <FaMagic className="text-xl md:text-2xl text-cyan-300" />
              </div>

              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-cyan-300/70">
                  Experiencia
                </p>

                <h3 className="text-2xl md:text-3xl font-black text-white">
                  PRO
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 md:mb-8">
              Desbloqueá predicciones especiales, desafíos exclusivos
              y herramientas avanzadas para dominar tu liga.
            </p>

            <div className="space-y-4">
              {proFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4"
                >
                  <div className="rounded-full bg-cyan-400/10 border border-cyan-400/20 p-2 mt-0.5">
                    <FaCheck className="text-sm text-cyan-300" />
                  </div>

                  <span className="text-sm sm:text-base text-zinc-100 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Usuario NO logueado */}
            {!user && (
              <Link
                to="/login"
                className="
                  mt-8
                  inline-flex
                  w-full sm:w-auto
                  items-center
                  justify-center
                  rounded-2xl
                  bg-yellow-400
                  px-6
                  py-3
                  font-bold
                  text-black
                  transition-all duration-300
                  hover:scale-105
                  hover:bg-yellow-300
                "
              >
                <FaCrown className="mr-2 text-sm" />

                Iniciar sesión para ser PRO
              </Link>
            )}

            {/* Usuario FREE */}
            {user && !user.isPro && (
              <button
                onClick={handleClick}
                disabled={loading}
                className="
                  mt-8
                  inline-flex
                  w-full sm:w-auto
                  items-center
                  justify-center
                  rounded-2xl
                  bg-yellow-400
                  px-6
                  py-3
                  font-bold
                  text-black
                  transition-all duration-300
                  hover:cursor-pointer
                  hover:scale-105
                  hover:bg-yellow-300

                  disabled:opacity-50
                  disabled:cursor-not-allowed
                  disabled:hover:scale-100
                "
              >
                <FaCrown className="mr-2 text-sm" />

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
                  mt-8
                  inline-flex
                  w-full sm:w-auto
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-cyan-400/20
                  bg-cyan-400/10
                  px-6
                  py-3
                  font-bold
                  text-cyan-300
                "
              >
                <FaCrown className="mr-2 text-sm" />

                Ya sos PRO 👑
              </div>
            )}

            {/* Footer text */}
            <div className="mt-8 md:mt-10 border-t border-white/10 pt-5 md:pt-6">
              <p className="text-sm text-cyan-200/80 leading-relaxed">
                Pensado para quienes quieren vivir el Mundial como verdaderos analistas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}