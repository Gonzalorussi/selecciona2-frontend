import {
  FaTrophy,
  FaUsers,
  FaShieldAlt,
  FaChartBar,
  FaFutbol,
  FaFire,
  FaChevronRight,
} from "react-icons/fa";

export default function AdminSidebar({
  tab,
  setTab,
}) {
  const items = [
    {
      id: "matches",
      label: "Partidos",
      description:
        "Resultados y estados",
      icon: FaFutbol,
    },
    {
      id: "groups",
      label: "Grupos",
      description:
        "Fases y clasificación",
      icon: FaUsers,
    },
    {
      id: "teams",
      label: "Equipos",
      description:
        "Selecciones participantes",
      icon: FaShieldAlt,
    },
    {
      id: "players",
      label: "Jugadores",
      description:
        "Planteles y figuras",
      icon: FaUsers,
    },
    {
      id: "stats",
      label: "Estadísticas",
      description:
        "Datos y métricas",
      icon: FaChartBar,
    },
  ];

  return (
    <aside
      className="
        hidden
        lg:flex
        w-[320px]
        shrink-0
        border-r
        border-white/5
        bg-black/20
        backdrop-blur-xl
      "
    >

      <div
        className="
          sticky
          top-0
          h-screen
          w-full
          overflow-y-auto
          px-6
          pt-28
          pb-8
        "
      >

        {/* LOGO / HEADER */}
        <div className="mb-10">

          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-purple-400/20
              bg-purple-500/10
              px-4
              py-1.5
              text-sm
              font-semibold
              text-purple-300
              backdrop-blur-md
            "
          >
            ⚙️ Control Center
          </div>

          <h1
            className="
              mt-5
              text-4xl
              font-black
              leading-none
              tracking-tight
            "
          >
            Admin
            <br />
            Panel
          </h1>

          <p
            className="
              mt-4
              text-sm
              leading-relaxed
              text-zinc-500
              max-w-xs
            "
          >
            Gestión completa del torneo,
            rankings y eventos competitivos.
          </p>
        </div>

        {/* NAVIGATION */}
        <div>

          <div className="mb-4 px-2">
            <p
              className="
                text-xs
                uppercase
                tracking-[0.25em]
                text-zinc-600
              "
            >
              Navegación
            </p>
          </div>

          <div className="space-y-2">
            {items.map((item) => {
              const Icon = item.icon;

              const active =
                tab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() =>
                    setTab(item.id)
                  }
                  className={`
                    group
                    relative
                    w-full
                    overflow-hidden
                    rounded-2xl
                    border
                    px-4
                    py-4
                    text-left
                    transition-all
                    duration-300

                    ${
                      active
                        ? `
                          border-purple-400/20
                          bg-purple-500/10
                          shadow-[0_0_30px_rgba(168,85,247,0.08)]
                        `
                        : `
                          border-transparent
                          bg-white/[0.02]
                          hover:bg-white/[0.05]
                          hover:border-white/10
                        `
                    }
                  `}
                >

                  {/* glow */}
                  {active && (
                    <div
                      className="
                        absolute
                        top-0
                        right-0
                        w-24
                        h-24
                        rounded-full
                        bg-purple-500/20
                        blur-2xl
                      "
                    />
                  )}

                  <div
                    className="
                      relative z-10
                      flex
                      items-center
                      gap-4
                    "
                  >

                    {/* ICON */}
                    <div
                      className={`
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        transition-all

                        ${
                          active
                            ? `
                              border-purple-400/20
                              bg-purple-500/15
                              text-purple-300
                            `
                            : `
                              border-white/10
                              bg-white/[0.04]
                              text-zinc-400
                              group-hover:text-white
                            `
                        }
                      `}
                    >
                      <Icon size={18} />
                    </div>

                    {/* TEXT */}
                    <div className="flex-1 min-w-0">

                      <p
                        className={`
                          font-semibold
                          transition-colors

                          ${
                            active
                              ? "text-white"
                              : "text-zinc-300 group-hover:text-white"
                          }
                        `}
                      >
                        {item.label}
                      </p>

                      <p
                        className="
                          mt-1
                          text-xs
                          text-zinc-500
                        "
                      >
                        {item.description}
                      </p>
                    </div>

                    {/* arrow */}
                    <FaChevronRight
                      className={`
                        text-xs
                        transition-all

                        ${
                          active
                            ? `
                              text-purple-300
                              translate-x-0
                              opacity-100
                            `
                            : `
                              text-zinc-600
                              opacity-0
                              -translate-x-1
                              group-hover:opacity-100
                              group-hover:translate-x-0
                            `
                        }
                      `}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* DIVIDER */}
        <div
          className="
            my-8
            h-px
            bg-gradient-to-r
            from-transparent
            via-white/10
            to-transparent
          "
        />

        {/* CLOSE ROUND */}
        <div>

          <div className="mb-4 px-2">
            <p
              className="
                text-xs
                uppercase
                tracking-[0.25em]
                text-zinc-600
              "
            >
              Acciones críticas
            </p>
          </div>

          <button
            onClick={() =>
              setTab("close")
            }
            className={`
              group
              relative
              w-full
              overflow-hidden
              rounded-2xl
              border
              px-5
              py-5
              text-left
              transition-all
              duration-300

              ${
                tab === "close"
                  ? `
                    border-orange-400/30
                    bg-orange-500/15
                  `
                  : `
                    border-orange-400/10
                    bg-orange-500/5
                    hover:bg-orange-500/10
                  `
              }
            `}
          >

            {/* glow */}
            <div
              className="
                absolute
                -top-10
                right-0
                w-28
                h-28
                rounded-full
                bg-orange-500/20
                blur-2xl
              "
            />

            <div
              className="
                relative z-10
                flex
                items-center
                gap-4
              "
            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-orange-400/20
                  bg-orange-500/10
                  text-orange-300
                "
              >
                <FaFire size={20} />
              </div>

              <div>
                <p
                  className="
                    font-bold
                    text-white
                  "
                >
                  Cerrar ronda
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    leading-relaxed
                    text-orange-200/70
                  "
                >
                  Generar eventos y
                  consolidar rankings.
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* FOOTER */}
        <div
          className="
            mt-10
            rounded-2xl
            border
            border-white/5
            bg-white/[0.02]
            p-4
          "
        >
          <p
            className="
              text-xs
              uppercase
              tracking-[0.2em]
              text-zinc-600
            "
          >
            Sistema
          </p>

          <p
            className="
              mt-2
              text-sm
              font-semibold
              text-zinc-300
            "
          >
            Mundial 2026 Admin
          </p>

          <p
            className="
              mt-1
              text-xs
              text-zinc-500
            "
          >
            Ranking LIVE · Eventos automáticos
          </p>
        </div>
      </div>
    </aside>
  );
}