import { useEffect, useMemo, useState } from "react";

import {
  FaCheck,
  FaClock,
  FaPlay,
  FaSave,
} from "react-icons/fa";

import Swal from "sweetalert2";

import api from "../../api/api";

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    fetchMatches();
  }, []);

  async function fetchMatches() {
    try {
      const { data } = await api.get(
        "/matches"
      );

      setMatches(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleUpdate(
    matchId,
    field,
    value
  ) {
    const updatedMatches = matches.map(
      (match) =>
        match.id === matchId
          ? {
              ...match,
              [field]: value,
            }
          : match
    );

    setMatches(updatedMatches);
  }

  async function saveMatch(match) {
    try {
      setSavingId(match.id);

      await api.put(
        `/matches/${match.id}`,
        {
          homeScore: Number(
            match.homeScore
          ),
          awayScore: Number(
            match.awayScore
          ),
          status: match.status,
        }
      );

      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Partido actualizado",
        showConfirmButton: false,
        timer: 1800,
        background: "#18181b",
        color: "#fff",
      });
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title:
          "No se pudo actualizar el partido",
        background: "#18181b",
        color: "#fff",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setSavingId(null);
    }
  }

  const groupedMatches = useMemo(() => {
    return matches.reduce((acc, match) => {
      const stage =
        match.stage || "Sin fase";

      if (!acc[stage]) {
        acc[stage] = [];
      }

      acc[stage].push(match);

      return acc;
    }, {});
  }, [matches]);

  function getStatusConfig(status) {
    switch (status) {
      case "live":
        return {
          label: "LIVE",
          className:
            "bg-red-500/15 text-red-300 border-red-500/20",
          icon: <FaPlay size={10} />,
        };

      case "finished":
        return {
          label: "FINALIZADO",
          className:
            "bg-green-500/15 text-green-300 border-green-500/20",
          icon: <FaCheck size={10} />,
        };

      default:
        return {
          label: "PENDIENTE",
          className:
            "bg-zinc-500/10 text-zinc-300 border-zinc-500/20",
          icon: <FaClock size={10} />,
        };
    }
  }

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500 mb-3">
            Match Control
          </p>

          <h2 className="text-4xl font-black">
            Gestión de partidos
          </h2>

          <p className="text-zinc-400 mt-4 max-w-2xl">
            Actualizá resultados, controlá
            estados del torneo y dispará el
            sistema LIVE de rankings y
            actividades automáticas.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-zinc-900/80 border border-white/5 rounded-2xl px-5 py-4 min-w-[140px]">
            <p className="text-zinc-500 text-sm">
              Total
            </p>

            <p className="text-3xl font-black mt-1">
              {matches.length}
            </p>
          </div>

          <div className="bg-zinc-900/80 border border-white/5 rounded-2xl px-5 py-4 min-w-[140px]">
            <p className="text-zinc-500 text-sm">
              LIVE
            </p>

            <p className="text-3xl font-black text-red-400 mt-1">
              {
                matches.filter(
                  (m) => m.status === "live"
                ).length
              }
            </p>
          </div>
        </div>
      </div>

      {/* STAGES */}
      <div className="space-y-10">
        {Object.entries(groupedMatches).map(
          ([stage, stageMatches]) => (
            <section key={stage}>

              {/* STAGE HEADER */}
              <div className="flex items-center justify-between mb-5">

                <div>
                  <h3 className="text-2xl font-black capitalize">
                    {stage}
                  </h3>

                  <p className="text-zinc-500 text-sm mt-1">
                    {stageMatches.length} partidos
                  </p>
                </div>

                <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent ml-6" />
              </div>

              {/* MATCHES GRID */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {stageMatches.map((match) => {
                  const status =
                    getStatusConfig(
                      match.status
                    );

                  const winner =
                    match.homeScore >
                    match.awayScore
                      ? match.homeTeam
                      : match.awayScore >
                        match.homeScore
                      ? match.awayTeam
                      : "Empate";

                  return (
                    <div
                      key={match.id}
                      className="
                        group
                        relative
                        overflow-hidden
                        rounded-3xl
                        border
                        border-white/5
                        bg-zinc-900/70
                        backdrop-blur-sm
                        p-6
                        transition-all
                        duration-300
                        hover:border-white/10
                        hover:-translate-y-1
                      "
                    >

                      {/* glow */}
                      <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.03] blur-3xl rounded-full" />

                      <div className="relative z-10">

                        {/* TOP */}
                        <div className="flex items-start justify-between gap-4 mb-6">

                          <div>
                            <p className="text-zinc-500 text-xs uppercase tracking-[0.25em] mb-2">
                              Match ID
                            </p>

                            <p className="font-mono text-sm text-zinc-300">
                              {match.id}
                            </p>
                          </div>

                          <div
                            className={`
                              inline-flex
                              items-center
                              gap-2
                              rounded-full
                              border
                              px-3
                              py-1.5
                              text-xs
                              font-bold
                              ${status.className}
                            `}
                          >
                            {status.icon}

                            {status.label}
                          </div>
                        </div>

                        {/* TEAMS */}
                        <div className="space-y-4 mb-8">

                          {/* HOME */}
                          <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-black/20 px-4 py-4">
                            <div>
                              <p className="text-xs text-zinc-500 uppercase mb-1">
                                Local
                              </p>

                              <h4 className="text-lg font-bold">
                                {match.homeTeam}
                              </h4>
                            </div>

                            <input
                              type="number"
                              value={
                                match.homeScore ??
                                ""
                              }
                              onChange={(e) =>
                                handleUpdate(
                                  match.id,
                                  "homeScore",
                                  e.target.value
                                )
                              }
                              className="
                                w-20
                                rounded-2xl
                                border
                                border-white/10
                                bg-zinc-950
                                py-3
                                text-center
                                text-2xl
                                font-black
                                outline-none
                                transition
                                focus:border-white/20
                              "
                            />
                          </div>

                          {/* AWAY */}
                          <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-black/20 px-4 py-4">
                            <div>
                              <p className="text-xs text-zinc-500 uppercase mb-1">
                                Visitante
                              </p>

                              <h4 className="text-lg font-bold">
                                {match.awayTeam}
                              </h4>
                            </div>

                            <input
                              type="number"
                              value={
                                match.awayScore ??
                                ""
                              }
                              onChange={(e) =>
                                handleUpdate(
                                  match.id,
                                  "awayScore",
                                  e.target.value
                                )
                              }
                              className="
                                w-20
                                rounded-2xl
                                border
                                border-white/10
                                bg-zinc-950
                                py-3
                                text-center
                                text-2xl
                                font-black
                                outline-none
                                transition
                                focus:border-white/20
                              "
                            />
                          </div>
                        </div>

                        {/* CONTROLS */}
                        <div className="flex flex-col lg:flex-row gap-4">

                          <select
                            value={match.status}
                            onChange={(e) =>
                              handleUpdate(
                                match.id,
                                "status",
                                e.target.value
                              )
                            }
                            className="
                              flex-1
                              rounded-2xl
                              border
                              border-white/10
                              bg-zinc-950
                              px-4
                              py-4
                              text-white
                              outline-none
                            "
                          >
                            <option value="upcoming">
                              Upcoming
                            </option>

                            <option value="live">
                              Live
                            </option>

                            <option value="finished">
                              Finished
                            </option>
                          </select>

                          <button
                            onClick={() =>
                              saveMatch(match)
                            }
                            disabled={
                              savingId ===
                              match.id
                            }
                            className="
                              inline-flex
                              items-center
                              justify-center
                              gap-3
                              rounded-2xl
                              bg-white
                              px-6
                              py-4
                              font-bold
                              text-black
                              transition-all
                              duration-300
                              hover:scale-[1.02]
                              hover:bg-zinc-200
                              disabled:opacity-50
                            "
                          >
                            <FaSave />

                            {savingId ===
                            match.id
                              ? "Guardando..."
                              : "Guardar"}
                          </button>
                        </div>

                        {/* WINNER */}
                        <div className="
                          mt-6
                          rounded-2xl
                          border
                          border-emerald-500/10
                          bg-emerald-500/5
                          px-4
                          py-3
                        ">
                          <p className="text-xs uppercase tracking-[0.2em] text-emerald-300/70 mb-1">
                            Winner automático
                          </p>

                          <p className="font-bold text-emerald-300">
                            {winner}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )
        )}
      </div>
    </div>
  );
}