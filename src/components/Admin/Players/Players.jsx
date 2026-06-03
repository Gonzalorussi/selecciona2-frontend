import { useEffect, useMemo, useState } from "react";
import { FaUsers } from "react-icons/fa";

import api from "../../../api/api";

import PlayerModal from "./PlayerModal";
import { createPortal } from "react-dom";

const PLAYERS_PER_PAGE = 30;

const POSITION_LABELS = {
    goalkeeper: "Arquero",
    defender: "Defensor",
    midfielder: "Volante",
    forward: "Delantero",
};

export default function Players() {
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPlayer, setSelectedPlayer] = useState(null);
    const [openModal, setOpenModal] = useState(false);

    const [search, setSearch] = useState("");
    const [teamFilter, setTeamFilter] =
        useState("all");

    const [positionFilter, setPositionFilter] =
        useState("all");

    const [currentPage, setCurrentPage] =
        useState(1);

    useEffect(() => {
        fetchPlayers();
    }, []);

    async function fetchPlayers() {
        try {

            const cached =
                localStorage.getItem(
                    "admin-players"
                );

            if (cached) {

                const parsed =
                    JSON.parse(cached);

                const now =
                    Date.now();

                const ONE_DAY =
                    24 *
                    60 *
                    60 *
                    1000;

                const diff =
                    now -
                    parsed.timestamp;

                if (diff < ONE_DAY) {

                    setPlayers(
                        parsed.data
                    );

                    setLoading(false);

                    return;
                }
            }

            const { data } =
                await api.get("/players");

            setPlayers(data);

            const cache = {
                data,
                timestamp:
                    Date.now(),
            };

            localStorage.setItem(
                "admin-players",
                JSON.stringify(cache)
            );

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const teams = useMemo(() => {
        return [
            ...new Set(
                players
                    .map((player) => player.team)
                    .filter(Boolean)
            ),
        ].sort();
    }, [players]);

    const filteredPlayers = useMemo(() => {
        return players.filter((player) => {
            const matchesSearch =
                player.name
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    );

            const matchesTeam =
                teamFilter === "all"
                    ? true
                    : player.team ===
                    teamFilter;

            const matchesPosition =
                positionFilter === "all"
                    ? true
                    : player.position ===
                    positionFilter;

            return (
                matchesSearch &&
                matchesTeam &&
                matchesPosition
            );
        });
    }, [
        players,
        search,
        teamFilter,
        positionFilter,
    ]);

    const totalPages = Math.ceil(
        filteredPlayers.length /
        PLAYERS_PER_PAGE
    );

    const paginatedPlayers =
        useMemo(() => {
            const start =
                (currentPage - 1) *
                PLAYERS_PER_PAGE;

            const end =
                start +
                PLAYERS_PER_PAGE;

            return filteredPlayers.slice(
                start,
                end
            );
        }, [
            filteredPlayers,
            currentPage,
        ]);

    useEffect(() => {
        setCurrentPage(1);
    }, [
        search,
        teamFilter,
        positionFilter,
    ]);

    return (
        <section
            className="
        relative
        overflow-hidden
        rounded-3xl
        border border-white/10
        bg-white/[0.03]
        backdrop-blur-xl
        p-6 md:p-8
      "
        >
            <div
                className="
          absolute
          -top-24
          right-0
          w-72
          h-72
          rounded-full
          bg-purple-500/10
          blur-3xl
        "
            />

            <div className="relative z-10">

                {/* HEADER */}
                <div className="mb-8">

                    <p
                        className="
              text-sm
              uppercase
              tracking-[0.25em]
              text-purple-400
              font-semibold
              mb-2
            "
                    >
                        Administración
                    </p>

                    <h2
                        className="
              flex items-center gap-3
              text-3xl md:text-4xl
              font-black
            "
                    >
                        <FaUsers
                            className="
                text-purple-400
              "
                        />

                        Jugadores
                    </h2>

                    <p
                        className="
              mt-3
              text-zinc-400
            "
                    >
                        {
                            filteredPlayers.length
                        }{" "}
                        jugadores encontrados.
                    </p>

                </div>

                {/* FILTERS */}
                <div
                    className="
            grid
            gap-4
            mb-8

            md:grid-cols-3
          "
                >

                    <input
                        type="text"
                        placeholder="Buscar jugador..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        className="
              rounded-2xl
              border border-white/10
              bg-zinc-900/60
              px-4 py-3
              outline-none
              focus:border-purple-400
            "
                    />

                    <select
                        value={teamFilter}
                        onChange={(e) =>
                            setTeamFilter(
                                e.target.value
                            )
                        }
                        className="
              rounded-2xl
              border border-white/10
              bg-zinc-900/60
              px-4 py-3
              outline-none
              focus:border-purple-400
            "
                    >
                        <option value="all">
                            Todos los equipos
                        </option>

                        {teams.map((team) => (
                            <option
                                key={team}
                                value={team}
                            >
                                {team}
                            </option>
                        ))}
                    </select>

                    <select
                        value={positionFilter}
                        onChange={(e) =>
                            setPositionFilter(
                                e.target.value
                            )
                        }
                        className="
              rounded-2xl
              border border-white/10
              bg-zinc-900/60
              px-4 py-3
              outline-none
              focus:border-purple-400
            "
                    >
                        <option value="all">
                            Todas las posiciones
                        </option>

                        <option value="goalkeeper">
                            Arquero
                        </option>

                        <option value="defender">
                            Defensor
                        </option>

                        <option value="midfielder">
                            Volante
                        </option>

                        <option value="forward">
                            Delantero
                        </option>
                    </select>

                </div>

                {/* CONTENT */}
                {loading ? (
                    <div className="py-20 text-center">
                        Cargando jugadores...
                    </div>
                ) : (
                    <>
                        <div
                            className="
                overflow-x-auto
                rounded-2xl
                border border-white/10
              "
                        >
                            <table
                                className="
                  w-full
                  text-sm
                "
                            >
                                <thead
                                    className="
                    bg-white/[0.03]
                  "
                                >
                                    <tr>
                                        <th className="p-4 text-left">
                                            Jugador
                                        </th>

                                        <th className="p-4 text-left">
                                            Equipo
                                        </th>

                                        <th className="p-4 text-left">
                                            Posición
                                        </th>

                                        <th className="p-4 text-center">
                                            ⚽
                                        </th>

                                        <th className="p-4 text-center">
                                            🎯
                                        </th>

                                        <th className="p-4 text-center">
                                            ⭐
                                        </th>

                                        <th className="p-4 text-center">
                                            Acción
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {paginatedPlayers.map(
                                        (
                                            player
                                        ) => (
                                            <tr
                                                key={
                                                    player.firestoreId
                                                }
                                                className="
                          border-t
                          border-white/5
                        "
                                            >
                                                <td className="p-4">
                                                    {
                                                        player.name
                                                    }
                                                </td>

                                                <td className="p-4">
                                                    {player.team ||
                                                        "-"}
                                                </td>

                                                <td className="p-4">
                                                    {POSITION_LABELS[
                                                        player.position
                                                    ] ||
                                                        player.position ||
                                                        "-"}
                                                </td>

                                                <td className="p-4 text-center">
                                                    {
                                                        player.goals
                                                    }
                                                </td>

                                                <td className="p-4 text-center">
                                                    {
                                                        player.assists
                                                    }
                                                </td>

                                                <td className="p-4 text-center">
                                                    {
                                                        player.mvp
                                                    }
                                                </td>

                                                <td className="p-4 text-center">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedPlayer(player);
                                                            setOpenModal(true);
                                                        }}
                                                        className="
                              px-3 py-2
                              rounded-xl
                              bg-purple-500
                              text-black
                              font-semibold
                            "
                                                    >
                                                        Editar
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* PAGINATION */}
                        <div
                            className="
                flex
                justify-center
                items-center
                gap-4
                mt-8
              "
                        >
                            <button
                                disabled={
                                    currentPage ===
                                    1
                                }
                                onClick={() =>
                                    setCurrentPage(
                                        (
                                            prev
                                        ) =>
                                            prev -
                                            1
                                    )
                                }
                                className="
                  px-4 py-2
                  rounded-xl
                  border border-white/10
                  disabled:opacity-30
                "
                            >
                                Anterior
                            </button>

                            <span>
                                Página{" "}
                                {
                                    currentPage
                                }{" "}
                                de{" "}
                                {
                                    totalPages
                                }
                            </span>

                            <button
                                disabled={
                                    currentPage ===
                                    totalPages
                                }
                                onClick={() =>
                                    setCurrentPage(
                                        (
                                            prev
                                        ) =>
                                            prev +
                                            1
                                    )
                                }
                                className="
                  px-4 py-2
                  rounded-xl
                  border border-white/10
                  disabled:opacity-30
                "
                            >
                                Siguiente
                            </button>
                        </div>
                    </>
                )}
            </div>
            {createPortal(
                <PlayerModal
                    open={openModal}
                    player={selectedPlayer}
                    onClose={() => {
                        setOpenModal(false);
                        setSelectedPlayer(null);
                    }}
                    onUpdated={(updatedPlayer) => {
                        setPlayers((prev) =>
                            prev.map((p) =>
                                p.firestoreId === updatedPlayer.firestoreId
                                    ? { ...p, ...updatedPlayer }
                                    : p
                            )
                        );
                    }}
                />,
                document.body
            )}
        </section>
    );
}