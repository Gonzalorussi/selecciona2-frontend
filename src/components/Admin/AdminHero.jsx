import {
  FaBolt,
  FaFire,
  FaTrophy,
  FaWaveSquare,
} from "react-icons/fa";

export default function AdminHero() {
  const date = new Date().toLocaleDateString(
    "es-AR",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <section
      className="
        relative
        overflow-hidden
        rounded-[2rem]
        border
        border-white/10
        bg-gradient-to-br
        from-zinc-900
        via-zinc-950
        to-black
        px-6
        md:px-10
        py-10
        md:py-14
      "
    >

      {/* cinematic overlays */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-br
          from-purple-500/10
          via-transparent
          to-cyan-500/10
        "
      />

      {/* glow top */}
      <div
        className="
          absolute
          -top-24
          right-0
          w-[420px]
          h-[420px]
          rounded-full
          bg-purple-500/15
          blur-3xl
        "
      />

      {/* glow bottom */}
      <div
        className="
          absolute
          bottom-0
          left-0
          w-[320px]
          h-[320px]
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      {/* grid effect */}
      <div
        className="
          absolute inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]
          bg-[size:48px_48px]
        "
      />

      <div className="relative z-10">

        {/* TOP */}
        <div className="flex flex-wrap items-center gap-3">

          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-red-400/20
              bg-red-500/10
              px-4
              py-1.5
              text-sm
              font-semibold
              text-red-300
              backdrop-blur-md
            "
          >
            <FaBolt />

            Administración LIVE
          </div>

          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/10
              bg-white/[0.04]
              px-4
              py-1.5
              text-sm
              text-zinc-300
              backdrop-blur-md
            "
          >
            {date}
          </div>
        </div>

        {/* TITLE */}
        <h1
          className="
            mt-8
            max-w-4xl
            text-5xl
            md:text-7xl
            font-black
            leading-[0.95]
            tracking-tight
          "
        >
          Control total
          <br />
          del torneo.
        </h1>

        {/* SUBTITLE */}
        <p
          className="
            mt-6
            max-w-3xl
            text-lg
            md:text-xl
            leading-relaxed
            text-zinc-400
          "
        >
          Gestioná partidos, rankings,
          eventos automáticos y cierres
          competitivos en tiempo real
          desde un único centro de control.
        </p>

        {/* STATS */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            md:grid-cols-3
            gap-4
          "
        >

          {/* CARD */}
          <div
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              p-5
              transition-all
              duration-300
              hover:border-purple-400/20
              hover:bg-white/[0.06]
            "
          >
            <div
              className="
                absolute
                -top-10
                right-0
                w-28
                h-28
                rounded-full
                bg-purple-500/10
                blur-2xl
              "
            />

            <div className="relative z-10">
              <div
                className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-purple-500/10
                  border
                  border-purple-400/20
                  flex
                  items-center
                  justify-center
                  text-purple-300
                  text-lg
                "
              >
                <FaFire />
              </div>

              <p className="mt-5 text-zinc-500 text-sm">
                Estado
              </p>

              <p className="mt-1 text-xl font-bold">
                Temporada activa
              </p>
            </div>
          </div>

          {/* CARD */}
          <div
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              p-5
              transition-all
              duration-300
              hover:border-cyan-400/20
              hover:bg-white/[0.06]
            "
          >
            <div
              className="
                absolute
                -top-10
                right-0
                w-28
                h-28
                rounded-full
                bg-cyan-500/10
                blur-2xl
              "
            />

            <div className="relative z-10">
              <div
                className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-cyan-500/10
                  border
                  border-cyan-400/20
                  flex
                  items-center
                  justify-center
                  text-cyan-300
                  text-lg
                "
              >
                <FaWaveSquare />
              </div>

              <p className="mt-5 text-zinc-500 text-sm">
                Sistema
              </p>

              <p className="mt-1 text-xl font-bold">
                Ranking LIVE
              </p>
            </div>
          </div>

          {/* CARD */}
          <div
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              p-5
              transition-all
              duration-300
              hover:border-yellow-400/20
              hover:bg-white/[0.06]
            "
          >
            <div
              className="
                absolute
                -top-10
                right-0
                w-28
                h-28
                rounded-full
                bg-yellow-500/10
                blur-2xl
              "
            />

            <div className="relative z-10">
              <div
                className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-yellow-500/10
                  border
                  border-yellow-400/20
                  flex
                  items-center
                  justify-center
                  text-yellow-300
                  text-lg
                "
              >
                <FaTrophy />
              </div>

              <p className="mt-5 text-zinc-500 text-sm">
                Actividades
              </p>

              <p className="mt-1 text-xl font-bold">
                Eventos automáticos
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}