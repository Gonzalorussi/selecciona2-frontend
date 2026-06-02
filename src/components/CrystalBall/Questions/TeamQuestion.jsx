import { useMemo, useState } from "react";

export default function TeamQuestion({
    teams,
    value,
    onChange,
}) {
    const [search, setSearch] =
        useState("");

    const filteredTeams =
        useMemo(() => {
            return teams.filter((team) =>
                team.nombre
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )
            );
        }, [teams, search]);

    return (
        <div className="mt-6">

            <input
                type="text"
                placeholder="Buscar selección..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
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
                    placeholder:text-zinc-500
                    outline-none
                    focus:border-fuchsia-400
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
                    pr-1
                "
            >
                {filteredTeams.map(
                    (team) => (
                        <button
                            key={team.id}
                            type="button"
                            onClick={() =>
                                onChange(team.id)
                            }
                            className={`
                                rounded-xl
                                border
                                p-3
                                transition-all
                                flex
                                flex-col
                                items-center
                                gap-2

                                ${
                                    value === team.id
                                        ? "border-fuchsia-400 bg-fuchsia-400/10"
                                        : "border-white/10 bg-zinc-800 hover:border-white/20"
                                }
                            `}
                        >
                            <img
                                src={team.bandera}
                                alt={team.nombre}
                                className="
                                    w-10
                                    h-7
                                    object-cover
                                    rounded
                                "
                            />

                            <span
                                className="
                                    text-xs
                                    text-center
                                    text-white
                                "
                            >
                                {team.nombre}
                            </span>
                        </button>
                    )
                )}
            </div>

        </div>
    );
}