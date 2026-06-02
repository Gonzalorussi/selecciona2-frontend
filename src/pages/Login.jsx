import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { motion } from "framer-motion";
import { FaFutbol, FaCrown } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import HeroImg from "../assets/hero1.png";
import Logo from "../assets/logo.png";

export default function Login() {
  const {
    user,
    loginWithGoogle,
  } = useAuth();

  if (user) {
    return (
      <Navigate
        to="/pickem"
        replace
      />
    );
  }

  return (
  <div className="relative min-h-[100dvh] overflow-hidden bg-zinc-950 py-16 sm:py-20 lg:py-24">

    {/* Fondo */}
    <div className="absolute inset-0">
      <img
        src={HeroImg}
        alt="Mundial"
        className="h-full w-full object-cover opacity-20"
      />

      <div className="absolute inset-0 bg-black/80" />

      <div className="absolute inset-0 bg-cyan-500/5" />
    </div>

    {/* Contenido */}
    <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-2">

      {/* Left */}
      <div className="hidden lg:flex flex-col justify-center px-10 xl:px-16">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <h1 className="mt-10 text-5xl xl:text-6xl font-black leading-tight text-white">
            Viví el Mundial
            <br />
            como nunca antes.
          </h1>

          <p className="mt-6 max-w-xl text-lg xl:text-xl leading-relaxed text-zinc-300">
            Predecí resultados, competí con amigos,
            desbloqueá funciones PRO y convertite
            en el verdadero analista del Mundial 2026.
          </p>

          {/* Highlights */}
          <div className="mt-10 flex flex-col gap-5">

            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-cyan-400/10 p-3 border border-cyan-400/20">
                <FaFutbol className="text-cyan-300 text-xl" />
              </div>

              <span className="text-zinc-200 text-lg">
                Predicciones en tiempo real
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-yellow-400/10 p-3 border border-yellow-400/20">
                <FaCrown className="text-yellow-300 text-xl" />
              </div>

              <span className="text-zinc-200 text-lg">
                Acceso a funciones PRO exclusivas
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right */}
      <div className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16 lg:py-20">

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="
            w-full
            max-w-md
            rounded-3xl
            border border-white/10
            bg-zinc-900/70
            backdrop-blur-xl
            p-6 sm:p-8 md:p-10
            shadow-[0_0_40px_rgba(0,0,0,0.35)]
          "
        >

          {/* Mobile logo */}
          <div className="lg:hidden mb-8 sm:mb-10 flex justify-center">
            <img
              src={Logo}
              alt="Selecciona2"
              className="w-[150px] sm:w-[180px]"
            />
          </div>

          <span
            className="
              inline-flex
              items-center
              rounded-full
              border border-cyan-400/20
              bg-cyan-400/10
              px-4
              py-1
              text-[10px] sm:text-xs
              font-semibold
              uppercase
              tracking-[0.2em]
              text-cyan-300
            "
          >
            Mundial 2026
          </span>

          <h2 className="mt-5 sm:mt-6 text-3xl sm:text-4xl font-black text-white">
            Iniciá sesión
          </h2>

          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Entrá con tu cuenta de Google y empezá
            a competir en el Pick&apos;em del Mundial.
          </p>

          {/* Google button */}
          <button
            onClick={loginWithGoogle}
            className="
              mt-8 sm:mt-10
              flex
              w-full
              items-center
              justify-center
              gap-3 sm:gap-4
              rounded-2xl
              bg-white
              px-5 sm:px-6
              py-4
              text-base sm:text-lg
              font-semibold
              text-black
              transition-all duration-300
              hover:scale-[1.02]
              hover:bg-zinc-100
              hover:cursor-pointer
            "
          >
            <FcGoogle className="text-2xl" />

            <span className="truncate">
              Continuar con Google
            </span>
          </button>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
              Al continuar aceptás los términos y condiciones.
            </p>

            <Link
              to="/"
              className="mt-4 inline-block text-sm text-cyan-300 transition hover:text-cyan-200"
            >
              ← Volver al inicio
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);
}