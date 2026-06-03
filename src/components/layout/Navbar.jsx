import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useEffect, useState } from "react";
import {
  FaBars,
  FaTimes,
  FaCrown,
} from "react-icons/fa";

import Logo from "../../assets/logo.png";

export default function Navbar() {
  const { user, logout } = useAuth();

  const location = useLocation();

  const isLoginPage =
    location.pathname === "/login";

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const scrollToSection = (
    sectionId
  ) => {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300
        ${
          scrolled
            ? "bg-zinc-950/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
            : "bg-transparent"
        }
      `}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-4 lg:py-5 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center"
        >
          <img
            src={Logo}
            alt="Selecciona2"
            className="w-[130px] sm:w-[150px] lg:w-[165px] transition duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Centro */}
        {!isLoginPage && (
          <div className="hidden lg:flex items-center gap-5">

            {!user && (
              <>
                <button
                  onClick={() =>
                    scrollToSection(
                      "how-it-works"
                    )
                  }
                  className="
                    px-3
                    py-1
                    text-base
                    font-medium
                    text-zinc-200
                    rounded-2xl
                    border border-transparent
                    transition-all duration-200
                    hover:border-white/10
                    hover:bg-white/[0.03]
                    hover:text-white
                  "
                >
                  Cómo funciona
                </button>

                <button
                  onClick={() =>
                    scrollToSection(
                      "upcoming-matches"
                    )
                  }
                  className="
                    px-3
                    py-1
                    text-base
                    font-medium
                    text-zinc-200
                    rounded-2xl
                    border border-transparent
                    transition-all duration-200
                    hover:border-white/10
                    hover:bg-white/[0.03]
                    hover:text-white
                  "
                >
                  Próximos partidos
                </button>
              </>
            )}

            <Link
              to="/leaderboard"
              className="
                px-3
                py-1
                text-base
                font-medium
                text-zinc-200
                rounded-2xl
                border border-transparent
                transition-all duration-200
                hover:border-white/10
                hover:bg-white/[0.03]
                hover:text-white
              "
            >
              Leaderboard
            </Link>

            <Link
              to="/groups"
              className="
                px-3
                py-1
                text-base
                font-medium
                text-zinc-200
                rounded-2xl
                border border-transparent
                transition-all duration-200
                hover:border-white/10
                hover:bg-white/[0.03]
                hover:text-white
              "
            >
              Grupos
            </Link>

            <Link
              to="/crystal-ball"
              className="
                px-3
                py-1
                text-base
                font-medium
                text-zinc-200
                rounded-2xl
                border border-transparent
                transition-all duration-200
                hover:border-white/10
                hover:bg-white/[0.03]
                hover:text-white
              "
            >
              Bola de Cristal
            </Link>

            {user && (
              <>
                <Link
                  to="/pickem"
                  className="
                    px-3
                    py-1
                    text-base
                    font-medium
                    text-zinc-200
                    rounded-2xl
                    border border-transparent
                    transition-all duration-200
                    hover:border-white/10
                    hover:bg-white/[0.03]
                    hover:text-white
                  "
                >
                  Pick&apos;em
                </Link>

                <Link
                  to="/ligas"
                  className="
                    px-3
                    py-1
                    text-base
                    font-medium
                    text-zinc-200
                    rounded-2xl
                    border border-transparent
                    transition-all duration-200
                    hover:border-white/10
                    hover:bg-white/[0.03]
                    hover:text-white
                  "
                >
                  Ligas
                </Link>

                <Link
                  to="/RULES"
                  className="
                    px-3
                    py-1
                    text-base
                    font-medium
                    text-zinc-200
                    rounded-2xl
                    border border-transparent
                    transition-all duration-200
                    hover:border-white/10
                    hover:bg-white/[0.03]
                    hover:text-white
                  "
                >
                  Reglas
                </Link>
              </>
            )}
          </div>
        )}

        {/* Derecha */}
        <button
          onClick={() =>
            setMobileOpen(!mobileOpen)
          }
          className="
            lg:hidden
            flex
            items-center
            justify-center
            w-11
            h-11
            rounded-2xl
            border
            border-white/10
            bg-white/5
            text-white
            transition-all
            duration-200
            hover:bg-white/10
          "
        >
          {mobileOpen ? (
            <FaTimes size={18} />
          ) : (
            <FaBars size={18} />
          )}
        </button>

        <div className="hidden lg:flex items-center gap-2 sm:gap-3 lg:gap-4 shrink-0">

          {/* SOLO mostrar si hay usuario Y NO es PRO */}
          {user && !user.isPro && (
            <Link
              to="/pickem"
              className="
                hidden lg:inline-flex
                items-center
                gap-2
                rounded-2xl
                bg-yellow-400
                px-4
                py-2
                text-sm
                font-bold
                text-black
                transition-all duration-300
                hover:scale-105
                hover:bg-yellow-300
              "
            >
              <FaCrown className="text-xs" />
              PRO
            </Link>
          )}

          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="
                    rounded-2xl
                    bg-yellow-400
                    px-3 sm:px-4 lg:px-5
                    py-2 lg:py-3
                    text-sm lg:text-base
                    font-semibold
                    text-black
                    transition
                    hover:scale-105
                  "
                >
                  Admin
                </Link>
              )}

              <div className="flex items-center gap-3 ml-2">
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="h-9 w-9 lg:h-11 lg:w-11 rounded-full border border-white/20"
                />

                <Link to={`/profile/${user.uid}`} className="hidden lg:block text-base text-zinc-300">
                  {user.displayName}
                </Link>
              </div>

              <button
                onClick={logout}
                className="
                  rounded-2xl
                  border
                  border-red-500/30
                  bg-red-500/20
                  px-3 sm:px-4 lg:px-5
                  py-2 lg:py-3
                  text-sm lg:text-base
                  font-semibold
                  text-red-300
                  transition-all duration-200
                  hover:bg-red-500
                  hover:text-white
                  hover:cursor-pointer
                "
              >
                Logout
              </button>
            </>
          ) : (
            !isLoginPage && (
              <Link
                to="/login"
                className="
                  rounded-2xl
                  bg-white
                  px-3 sm:px-4
                  py-2
                  text-sm sm:text-base
                  font-semibold
                  text-black
                  transition-all duration-200
                  hover:scale-105
                  hover:bg-zinc-200
                "
              >
                Ingresar
              </Link>
            )
          )}
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          lg:hidden
          fixed
          top-0
          right-0
          h-screen
          w-[85%]
          max-w-sm
          bg-zinc-950/95
          backdrop-blur-2xl
          border-l
          border-white/10
          z-[60]
          transition-all
          duration-300
          ease-out
          ${
            mobileOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        <div className="flex flex-col h-full p-6">

          {/* TOP */}
          <div className="flex items-center justify-between mb-10">
            <img
              src={Logo}
              alt="Selecciona2"
              className="w-[130px]"
            />

            <button
              onClick={() =>
                setMobileOpen(false)
              }
              className="
                w-10
                h-10
                rounded-xl
                bg-white/5
                border
                border-white/10
                flex
                items-center
                justify-center
              "
            >
              <FaTimes />
            </button>
          </div>

          {/* LINKS */}
          <div className="flex flex-col gap-3">

            <Link
              to="/leaderboard"
              onClick={() =>
                setMobileOpen(false)
              }
              className="
                rounded-2xl
                bg-white/5
                border
                border-white/10
                px-5
                py-4
                text-lg
                font-semibold
              "
            >
              Leaderboard
            </Link>

            <Link
              to="/groups"
              onClick={() =>
                setMobileOpen(false)
              }
              className="
                rounded-2xl
                bg-white/5
                border
                border-white/10
                px-5
                py-4
                text-lg
                font-semibold
              "
            >
              Grupos
            </Link>

            <Link
              to="/crystal-ball"
              onClick={() =>
                setMobileOpen(false)
              }
              className="
                rounded-2xl
                bg-white/5
                border
                border-white/10
                px-5
                py-4
                text-lg
                font-semibold
              "
            >
              Bola de Cristal
            </Link>

            <Link
              to="/rules"
              onClick={() =>
                setMobileOpen(false)
              }
              className="
                rounded-2xl
                bg-white/5
                border
                border-white/10
                px-5
                py-4
                text-lg
                font-semibold
              "
            >
              Reglas
            </Link>

            {user && (
              <>
                <Link
                  to="/pickem"
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  className="
                    rounded-2xl
                    bg-white/5
                    border
                    border-white/10
                    px-5
                    py-4
                    text-lg
                    font-semibold
                  "
                >
                  Pick'em
                </Link>

                <Link
                  to="/ligas"
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  className="
                    rounded-2xl
                    bg-white/5
                    border
                    border-white/10
                    px-5
                    py-4
                    text-lg
                    font-semibold
                  "
                >
                  Ligas
                </Link>
              </>
            )}
          </div>

          {/* USER */}
          {user ? (
            <div className="mt-auto">

              {!user.isPro && (
                <Link
                  to="/pickem"
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    w-full
                    rounded-2xl
                    bg-yellow-400
                    px-5
                    py-4
                    text-black
                    font-bold
                    mb-4
                  "
                >
                  <FaCrown />
                  Activar PRO
                </Link>
              )}

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="
                    w-14
                    h-14
                    rounded-full
                    border
                    border-white/20
                  "
                />

                <div>
                  <p className="font-bold">
                    {user.displayName}
                  </p>

                  <p className="text-zinc-500 text-sm">
                    {user.email}
                  </p>
                </div>
              </div>

              {user.role === "admin" && (
                <Link
                  to="/admin"
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    w-full
                    rounded-2xl
                    bg-yellow-400
                    px-5
                    py-4
                    text-black
                    font-bold
                    mb-4
                  "
                >
                  <FaCrown />
                  Admin
                </Link>
              )}

              <button
                onClick={logout}
                className="
                  w-full
                  rounded-2xl
                  border
                  border-red-500/20
                  bg-red-500/10
                  px-5
                  py-4
                  font-semibold
                  text-red-300
                "
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="mt-auto">
              <Link
                to="/login"
                onClick={() =>
                  setMobileOpen(false)
                }
                className="
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-white
                  px-5
                  py-4
                  font-bold
                  text-black
                "
              >
                Ingresar
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* OVERLAY */}
      {mobileOpen && (
        <div
          onClick={() =>
            setMobileOpen(false)
          }
          className="
            lg:hidden
            fixed
            inset-0
            bg-black/60
            backdrop-blur-sm
            z-50
          "
        />
      )}
    </header>
  );
}