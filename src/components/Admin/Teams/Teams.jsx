import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { FaFlag } from "react-icons/fa";

import api from "../../../api/Api";

import TeamCard from "./TeamCard";
import TeamModal from "./TeamModal";

export default function Teams() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [openModal, setOpenModal] = useState(false);

    const [search, setSearch] = useState("");
    const [groupFilter, setGroupFilter] =
        useState("all");

    const [statusFilter, setStatusFilter] =
        useState("all");

    useEffect(() => {
        fetchTeams();
    }, []);

    async function fetchTeams() {
        try {
            const { data } =
                await api.get("/teams");

            setTeams(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const groups = useMemo(() => {
        const uniqueGroups = [
            ...new Set(
                teams
                    .map((team) => team.group)
                    .filter(Boolean)
            ),
        ];

        return uniqueGroups.sort();
    }, [teams]);

    const filteredTeams = useMemo(() => {
        return teams.filter((team) => {

            const matchesSearch =
                team.nombre
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    );

            const matchesGroup =
                groupFilter === "all"
                    ? true
                    : team.group ===
                    groupFilter;

            const matchesStatus =
                statusFilter === "all"
                    ? true
                    : statusFilter ===
                        "active"
                        ? !team.eliminado
                        : team.eliminado;

            return (
                matchesSearch &&
                matchesGroup &&
                matchesStatus
            );
        });
    }, [
        teams,
        search,
        groupFilter,
        statusFilter,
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
            {/* Glow */}
            <div
                className="
                    absolute
                    -top-24
                    right-0
                    w-72
                    h-72
                    rounded-full
                    bg-cyan-500/10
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
                            text-cyan-400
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
                        <FaFlag className="text-cyan-400" />
                        Equipos
                    </h2>

                    <p
                        className="
                            mt-3
                            text-zinc-400
                        "
                    >
                        {teams.length} selecciones
                        registradas.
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
                        placeholder="Buscar equipo..."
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
                            focus:border-cyan-400
                        "
                    />

                    <select
                        value={groupFilter}
                        onChange={(e) =>
                            setGroupFilter(
                                e.target.value
                            )
                        }
                        className="
                            rounded-2xl
                            border border-white/10
                            bg-zinc-900/60
                            px-4 py-3
                            outline-none
                            focus:border-cyan-400
                        "
                    >
                        <option value="all">
                            Todos los grupos
                        </option>

                        {groups.map((group) => (
                            <option
                                key={group}
                                value={group}
                            >
                                Grupo {group}
                            </option>
                        ))}
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(
                                e.target.value
                            )
                        }
                        className="
                            rounded-2xl
                            border border-white/10
                            bg-zinc-900/60
                            px-4 py-3
                            outline-none
                            focus:border-cyan-400
                        "
                    >
                        <option value="all">
                            Todos
                        </option>

                        <option value="active">
                            En competencia
                        </option>

                        <option value="eliminated">
                            Eliminados
                        </option>
                    </select>

                </div>

                {/* CONTENT */}
                {loading ? (
                    <div className="py-20 text-center">
                        Cargando equipos...
                    </div>
                ) : (
                    <div
                        className="
                            grid
                            gap-6

                            sm:grid-cols-2
                            xl:grid-cols-3
                        "
                    >
                        {filteredTeams.map(
                            (team) => (
                                <TeamCard
                                    key={team.id}
                                    team={team}
                                    onEdit={(team) => {
                                        setSelectedTeam(team);
                                        setOpenModal(true);
                                    }}
                                />
                            )
                        )}
                    </div>
                )}

            </div>
            {
                createPortal(
                    <TeamModal
                        open={openModal}
                        team={selectedTeam}
                        onClose={() => {
                            setOpenModal(false);
                            setSelectedTeam(null);
                        }}
                        onUpdated={fetchTeams}
                    />,
                    document.body
                )
            }
        </section>
    );
}