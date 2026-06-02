import { useMemo, useState } from "react";

export default function PlayerQuestion({
    teams,
    players,
    value,
    onChange,
}) {
    const [teamSearch, setTeamSearch] =
        useState("");

    const [playerSearch, setPlayerSearch] =
        useState("");

    const [selectedTeam, setSelectedTeam] =
        useState(
            value?.teamId || null
        );

    const filteredTeams =
        useMemo(() => {
            return teams.filter((team) =>
                team.nombre
                    .toLowerCase()
                    .includes(
                        teamSearch.toLowerCase()
                    )
            );
        }, [teams, teamSearch]);

    const selectedTeamData =
        teams.find(
            (team) =>
                team.id === selectedTeam
        );

    const filteredPlayers =
        useMemo(() => {
            if (!selectedTeamData)
                return [];

            return players
                .filter(
                    (player) =>
                        player.team ===
                        selectedTeamData.nombre
                )
                .filter(
                    (player) =>
                        player.name
                            .toLowerCase()
                            .includes(
                                playerSearch.toLowerCase()
                            )
                )
                .sort((a, b) =>
                    a.name.localeCompare(
                        b.name
                    )
                );
        }, [
            players,
            selectedTeamData,
            playerSearch,
        ]);

    function handleTeamSelect(
        team
    ) {
        setSelectedTeam(team.id);
        setPlayerSearch("");

        onChange(null);

        setTimeout(() => {
            document
                .getElementById("players-section")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
        }, 100);
    }

    function handlePlayerSelect(
        player
    ) {
        onChange({
            firestoreId:
                player.firestoreId,
            name: player.name,
            teamId:
                selectedTeamData.id,
            teamName:
                selectedTeamData.nombre,
        });
    }

    return (
        <div className="mt-6">

            {/* SELECCIONES */}

            <h3
                className="
                    mb-3
                    text-sm
                    font-semibold
                    text-fuchsia-300
                "
            >
                Elegí una selección
            </h3>

            <input
                type="text"
                placeholder="Buscar selección..."
                value={teamSearch}
                onChange={(e) =>
                    setTeamSearch(
                        e.target.value
                    )
                }
                className="
                    w-full
                    rounded-xl
                    border
                    border-white/10
                    bg-zinc-800
                    px-4
                    py-3
                    text-white
                "
            />

            <div
                className="
                    mt-4
                    grid
                    grid-cols-2
                    sm:grid-cols-3
                    md:grid-cols-4
                    lg:grid-cols-6
                    gap-3
                "
            >
                {filteredTeams.map(
                    (team) => (
                        <button
                            key={team.id}
                            type="button"
                            onClick={() =>
                                handleTeamSelect(
                                    team
                                )
                            }
                            className={`
                                rounded-xl
                                border
                                p-3
                                transition-all

                                ${selectedTeam ===
                                    team.id
                                    ? "border-fuchsia-400 bg-fuchsia-400/10"
                                    : "border-white/10 bg-zinc-800"
                                }
                            `}
                        >
                            <img
                                src={
                                    team.bandera
                                }
                                alt={
                                    team.nombre
                                }
                                className="
                                    mx-auto
                                    w-10
                                    h-7
                                    object-cover
                                    rounded
                                "
                            />

                            <p
                                className="
                                    mt-2
                                    text-xs
                                    text-white
                                    text-center
                                "
                            >
                                {
                                    team.nombre
                                }
                            </p>
                        </button>
                    )
                )}
            </div>

            {/* JUGADORES */}

            {selectedTeamData && (
                <div id="players-section">
                    <h3
                        className="
                            mt-8
                            mb-3
                            text-sm
                            font-semibold
                            text-fuchsia-300
                        "
                    >
                        Jugadores de{" "}
                        {
                            selectedTeamData.nombre
                        }
                    </h3>

                    <input
                        type="text"
                        placeholder="Buscar jugador..."
                        value={
                            playerSearch
                        }
                        onChange={(e) =>
                            setPlayerSearch(
                                e.target.value
                            )
                        }
                        className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-zinc-800
                            px-4
                            py-3
                            text-white
                        "
                    />

                    <div
                        className="
                            mt-4
                            grid
                            grid-cols-1
                            md:grid-cols-2
                            gap-2
                        "
                    >
                        {filteredPlayers.map(
                            (player) => (
                                <button
                                    key={
                                        player.firestoreId
                                    }
                                    onClick={() =>
                                        handlePlayerSelect(
                                            player
                                        )
                                    }
                                    className={`
                                        rounded-xl
                                        border
                                        px-4
                                        py-3
                                        text-left
                                        transition-all

                                        ${value?.firestoreId ===
                                            player.firestoreId
                                            ? "border-fuchsia-400 bg-fuchsia-400/10 text-fuchsia-300"
                                            : "border-white/10 bg-zinc-800 text-white"
                                        }
                                    `}
                                >
                                    {
                                        player.name
                                    }
                                </button>
                            )
                        )}
                    </div>
                </div>
            )}

        </div>
    );
}