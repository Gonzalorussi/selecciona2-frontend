import {
  FaFutbol,
  FaChartLine,
  FaTrophy,
  FaMagic,
  FaCrown,
} from "react-icons/fa";

export default function HowItWorks() {
  const steps = [
    {
      icon: <FaFutbol className="w-10 h-10 text-cyan-400" />,
      title: "Predecí cada partido",
      description:
        "Elegí resultados, acertá marcadores y sumá puntos en cada fecha del Mundial."
    },
    {
      icon: <FaMagic className="w-10 h-10 text-cyan-300" />,
      title: "Activá tu Bola de Cristal",
      description:
        "Los usuarios PRO desbloquean predicciones especiales y desafíos exclusivos antes de que empiece el Mundial.",
      pro: true,
    },
    {
      icon: <FaChartLine className="w-10 h-10 text-cyan-400" />,
      title: "Seguí tu progreso",
      description:
        "Visualizá tu puntaje y compará tus predicciones con las de tus amigos en tiempo real."
    },
    {
      icon: <FaTrophy className="w-10 h-10 text-cyan-400" />,
      title: "Dominá tu liga",
      description:
        "Competí con amigos, seguí el ranking en vivo y demostrales quién sabe realmente de fútbol."
    }
  ];

  return (
    <section className="bg-zinc-900 py-16 sm:py-20 lg:py-24" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Cómo funciona
          </h2>

          <p className="mt-4 text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Todo lo que necesitás para competir durante el Mundial.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((step, idx) => {
            const isCrystalBall = step.title === "Activá tu Bola de Cristal";

            return (
              <div
                key={idx}
                className={`
                  relative
                  rounded-3xl
                  p-6 sm:p-8
                  flex flex-col items-center text-center
                  border
                  overflow-hidden
                  transition-all duration-300
                  md:hover:-translate-y-1
                  md:hover:scale-[1.02]

                  ${isCrystalBall
                    ? `
                        bg-cyan-500/10
                        border-cyan-400/20
                        shadow-[0_0_30px_rgba(34,211,238,0.08)]
                      `
                    : `
                        bg-zinc-800/30
                        border-white/5
                      `
                  }
                `}
              >

                {/* Badge PRO */}
                {step.pro && (
                  <span
                    className="
                      mb-5
                      rounded-full
                      border border-cyan-400/20
                      bg-yellow-400/90
                      px-3
                      py-1
                      text-[10px] sm:text-[11px]
                      font-semibold
                      uppercase
                      tracking-[0.2em]
                      text-black
                      flex
                      flex-row
                      gap-2
                      items-center
                    "
                  >
                    <FaCrown className="text-xs" />
                    PRO
                  </span>
                )}

                {/* Icon */}
                <div className="mb-5">
                  {step.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}