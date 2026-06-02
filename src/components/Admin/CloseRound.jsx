import { useState } from "react";

import {
  FaFire,
  FaCheckCircle,
  FaExclamationTriangle,
  FaBolt,
  FaTrophy,
} from "react-icons/fa";

import Swal from "sweetalert2";

import api from "../../api/api";

export default function CloseRound() {
  const [label, setLabel] = useState(
    "Fase de grupos - Fecha 1"
  );

  const [isFirstRound, setIsFirstRound] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [done, setDone] =
    useState(false);

  async function handleClose() {
    if (loading || done) return;

    const result = await Swal.fire({
      title: "¿Cerrar ronda?",
      text:
        "Se generarán eventos automáticos y actividades para todas las ligas.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, cerrar ronda",
      cancelButtonText: "Cancelar",
      background: "#18181b",
      color: "#fff",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#3f3f46",
    });

    if (!result.isConfirmed) return;

    setLoading(true);

    try {
      await api.post("/admin/close-round", {
        label,
        isFirstRound,
      });

      setDone(true);

      Swal.fire({
        icon: "success",
        title: "Ronda cerrada",
        text:
          "Los eventos fueron generados correctamente.",
        background: "#18181b",
        color: "#fff",
        confirmButtonColor: "#9333ea",
      });
    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          "No se pudo cerrar la ronda.",
        background: "#18181b",
        color: "#fff",
        confirmButtonColor: "#9333ea",
      });
    } finally {
      setLoading(false);
    }
  }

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
        p-6
        md:p-10
      "
    >

      {/* overlays */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-br
          from-orange-500/10
          via-transparent
          to-red-500/10
        "
      />

      <div
        className="
          absolute
          -top-24
          right-0
          w-[340px]
          h-[340px]
          rounded-full
          bg-orange-500/10
          blur-3xl
        "
      />

      <div className="relative z-10">

        {/* HEADER */}
        <div
          className="
            flex
            flex-col
            lg:flex-row
            lg:items-start
            lg:justify-between
            gap-8
          "
        >

          {/* LEFT */}
          <div className="max-w-3xl">

            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-orange-400/20
                bg-orange-500/10
                px-4
                py-1.5
                text-sm
                font-semibold
                text-orange-300
              "
            >
              <FaFire />

              Acción crítica
            </div>

            <h1
              className="
                mt-6
                text-4xl
                md:text-6xl
                font-black
                leading-[0.95]
              "
            >
              Cerrar ronda
              <br />
              competitiva.
            </h1>

            <p
              className="
                mt-6
                text-lg
                leading-relaxed
                text-zinc-400
                max-w-2xl
              "
            >
              Consolidá rankings, generá
              actividades automáticas y
              registrá el cierre oficial
              de la jornada para todas
              las ligas del sistema.
            </p>
          </div>

          {/* STATUS */}
          <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              p-6
              min-w-[280px]
            "
          >

            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-green-500/10
                  border
                  border-green-400/20
                  text-green-300
                "
              >
                <FaBolt />
              </div>

              <div>
                <p className="text-sm text-zinc-500">
                  Estado del sistema
                </p>

                <p className="font-bold">
                  Eventos LIVE activos
                </p>
              </div>
            </div>

            <div
              className="
                mt-6
                space-y-3
                text-sm
              "
            >

              <div className="flex items-center gap-3 text-zinc-300">
                <FaCheckCircle className="text-green-400" />
                Rankings automáticos
              </div>

              <div className="flex items-center gap-3 text-zinc-300">
                <FaCheckCircle className="text-green-400" />
                Actividades por liga
              </div>

              <div className="flex items-center gap-3 text-zinc-300">
                <FaCheckCircle className="text-green-400" />
                Detección de eventos
              </div>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            xl:grid-cols-[1fr_320px]
            gap-6
          "
        >

          {/* LEFT PANEL */}
          <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              p-6
            "
          >

            <div className="mb-6">
              <p className="text-sm text-zinc-500">
                Nombre de la ronda
              </p>

              <h2 className="mt-1 text-2xl font-bold">
                Configuración del cierre
              </h2>
            </div>

            <div className="space-y-6">

              {/* LABEL */}
              <div>
                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-zinc-300
                    mb-3
                  "
                >
                  Etiqueta visible
                </label>

                <input
                  value={label}
                  onChange={(e) =>
                    setLabel(e.target.value)
                  }
                  placeholder="Ej: Fase de grupos - Fecha 1"
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/30
                    px-5
                    py-4
                    text-white
                    outline-none
                    transition-all
                    placeholder:text-zinc-600
                    focus:border-orange-400/30
                    focus:bg-black/50
                  "
                />
              </div>

              {/* FIRST ROUND */}
              <div
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/20
                  p-5
                "
              >

                <div className="flex items-start gap-4">

                  <input
                    type="checkbox"
                    checked={isFirstRound}
                    onChange={(e) =>
                      setIsFirstRound(
                        e.target.checked
                      )
                    }
                    className="
                      mt-1
                      h-5
                      w-5
                      accent-orange-500
                    "
                  />

                  <div>
                    <p className="font-semibold">
                      Primera ronda
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        leading-relaxed
                        text-zinc-500
                      "
                    >
                      Usar baseline inicial
                      de 0 puntos para todos
                      los usuarios del sistema.
                    </p>
                  </div>
                </div>
              </div>

              {/* WARNING */}
              <div
                className="
                  flex
                  items-start
                  gap-4
                  rounded-2xl
                  border
                  border-yellow-400/10
                  bg-yellow-500/5
                  p-5
                "
              >
                <FaExclamationTriangle
                  className="
                    mt-1
                    text-yellow-300
                    shrink-0
                  "
                />

                <div>
                  <p className="font-semibold text-yellow-200">
                    Acción irreversible
                  </p>

                  <p
                    className="
                      mt-1
                      text-sm
                      leading-relaxed
                      text-yellow-200/70
                    "
                  >
                    El cierre generará
                    actividades automáticamente
                    para todas las ligas activas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              p-6
              flex
              flex-col
            "
          >

            <div
              className="
                flex
                items-center
                gap-3
              "
            >
              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-orange-500/10
                  border
                  border-orange-400/20
                  text-orange-300
                "
              >
                <FaTrophy />
              </div>

              <div>
                <p className="text-sm text-zinc-500">
                  Estado
                </p>

                <p className="font-bold">
                  {done
                    ? "Ronda cerrada"
                    : loading
                    ? "Procesando..."
                    : "Listo para ejecutar"}
                </p>
              </div>
            </div>

            <div className="mt-8 flex-1">

              <div
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/20
                  p-5
                "
              >
                <p className="text-sm text-zinc-500">
                  Ronda seleccionada
                </p>

                <p
                  className="
                    mt-2
                    text-xl
                    font-black
                    break-words
                  "
                >
                  {label}
                </p>
              </div>
            </div>

            {/* BUTTON */}
            <button
              disabled={
                loading || done
              }
              onClick={handleClose}
              className={`
                mt-8
                inline-flex
                items-center
                justify-center
                gap-3
                rounded-2xl
                px-6
                py-4
                font-bold
                transition-all
                duration-300

                ${
                  done
                    ? `
                      bg-green-500
                      text-white
                    `
                    : loading
                    ? `
                      bg-zinc-700
                      text-zinc-300
                      cursor-not-allowed
                    `
                    : `
                      bg-orange-500
                      text-white
                      hover:scale-[1.02]
                      hover:bg-orange-400
                    `
                }
              `}
            >
              {done ? (
                <>
                  <FaCheckCircle />
                  Ronda cerrada
                </>
              ) : loading ? (
                <>
                  <FaBolt />
                  Procesando...
                </>
              ) : (
                <>
                  <FaFire />
                  Cerrar ronda
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}