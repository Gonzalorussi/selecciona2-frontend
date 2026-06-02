import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaTwitter,
  FaTwitch,
  FaYoutube,
  FaCrown,
} from "react-icons/fa";

import Logo from "../../assets/logo.png";

import { useAuth } from "../../hooks/useAuth";

export default function Footer() {
  const { user } = useAuth();

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-zinc-950">

      {/* Glow superior */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 lg:gap-14">

          {/* Brand */}
          <div>
            <img
              src={Logo}
              alt="Selecciona2"
              className="w-[100px] sm:w-[120px]"
            />

            <p className="mt-5 max-w-sm text-sm sm:text-base text-zinc-400 leading-relaxed">
              El Pick&apos;em definitivo del Mundial 2026.
              Competí con amigos, desbloqueá funciones PRO
              y demostrales quién realmente sabe de fútbol.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="text-white font-semibold text-base sm:text-lg mb-5">
              Navegación
            </h3>

            <div className="flex flex-col gap-4">

              <Link
                to="/leaderboard"
                className="text-sm sm:text-base text-zinc-400 transition hover:text-cyan-300"
              >
                Leaderboard
              </Link>

              <Link
                to="/pickem"
                className="text-sm sm:text-base text-zinc-400 transition hover:text-cyan-300"
              >
                Pick&apos;em
              </Link>

              <Link
                to="/ligas"
                className="text-sm sm:text-base text-zinc-400 transition hover:text-cyan-300"
              >
                Ligas
              </Link>

              {/* Usuario NO logueado */}
              {!user && (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-sm sm:text-base text-yellow-300 transition hover:text-yellow-200"
                >
                  <FaCrown className="text-xs" />

                  Iniciar sesión para ser PRO
                </Link>
              )}

              {/* Usuario FREE */}
              {user && !user.isPro && (
                <Link
                  to="/pickem"
                  className="inline-flex items-center gap-2 text-sm sm:text-base text-yellow-300 transition hover:text-yellow-200"
                >
                  <FaCrown className="text-xs" />

                  Activar PRO
                </Link>
              )}

              {/* Usuario PRO */}
              {user?.isPro && (
                <div className="inline-flex items-center gap-2 text-sm sm:text-base text-cyan-300">
                  <FaCrown className="text-xs" />

                  Ya sos PRO
                </div>
              )}
            </div>
          </div>

          {/* Social / Motto */}
          <div>
            <h3 className="text-white font-semibold text-base sm:text-lg mb-5">
              Viví el Mundial
            </h3>

            <p className="text-zinc-400 leading-relaxed max-w-sm">
              Predicciones. Competencia. Gloria.
              Todo el Mundial, en un solo lugar.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="
            mt-14
            flex flex-col lg:flex-row
            items-center lg:items-center
            justify-between
            text-center lg:text-left
            gap-4
            border-t border-white/5
            pt-8
          "
        >
          <p className="text-xs sm:text-sm text-zinc-500">
            © 2026 LuminoSpark. Todos los derechos reservados.
          </p>

          <p className="text-xs sm:text-sm text-zinc-600">
            Hecho para fanáticos del fútbol ⚽
          </p>

          <p className="text-xs sm:text-sm text-zinc-500">
            Desarrollado por{" "}
            <a
              href="https://luminosparkdev.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-500 hover:text-cyan-400 transition"
            >
              LuminoSpark
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}