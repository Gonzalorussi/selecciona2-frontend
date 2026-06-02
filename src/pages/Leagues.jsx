import { useEffect, useState } from "react";

import { auth } from "../services/firebase";
import api from "../api/api";
import Swal from "sweetalert2";

import LeagueCard from "../components/leagues/LeagueCard";
import CreateLeagueModal from "../components/leagues/CreateLeagueModal";
import JoinLeagueModal from "../components/leagues/JoinLeagueModal";

export default function Leagues() {
    const [myLeagues, setMyLeagues] = useState([]);
    const [publicLeagues, setPublicLeagues] = useState([]);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showJoinModal, setShowJoinModal] = useState(false);

    useEffect(() => {
        fetchMyLeagues();
        fetchPublicLeagues();
    }, []);

    async function fetchMyLeagues() {
        try {
            const token =
                await auth.currentUser.getIdToken();

            const { data } = await api.get(
                "/leagues/me",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setMyLeagues(data);
        } catch (error) {
            console.error(error);
        }
    }

    async function fetchPublicLeagues() {
        try {
            const { data } = await api.get(
                "/leagues/public"
            );

            setPublicLeagues(data);
        } catch (error) {
            console.error(error);
        }
    }

    async function joinPublicLeague(leagueId) {
        try {
            const token =
                await auth.currentUser.getIdToken();

            await api.post(
                "/leagues/join",
                { leagueId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            Swal.fire({
                icon: "success",
                title: "Te uniste a la liga",
                background: "#18181b",
                color: "#fff",
                confirmButtonColor: "#9333ea",
            });

            fetchMyLeagues();
            fetchPublicLeagues();
        } catch (error) {
            console.error(error);

            Swal.fire({
                icon: "error",
                title: "No se pudo unir a la liga",
                background: "#18181b",
                color: "#fff",
                confirmButtonColor: "#9333ea",
            });
        }
    }

    const filteredPublicLeagues =
        publicLeagues.filter(
            (publicLeague) =>
                !myLeagues.some(
                    (myLeague) =>
                        myLeague.id === publicLeague.id
                )
        );

    return (
        <div className="min-h-screen">

            {/* HERO */}
            <section className="relative overflow-hidden border-b border-white/5 bg-zinc-950 pt-32 sm:pt-36 pb-16 sm:pb-20">

                {/* Glow */}
                <div className="absolute inset-0 bg-purple-500/5" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

                    <div className="max-w-3xl">

                        {/* badge */}
                        <span
                            className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-full
                            border
                            border-purple-400/20
                            bg-purple-400/10
                            px-3 sm:px-4
                            py-1
                            text-xs sm:text-sm
                            font-semibold
                            text-purple-300
                        "
                        >
                            🏆 Competencia social
                        </span>

                        {/* title */}
                        <h1
                            className="
                            mt-6
                            text-4xl
                            sm:text-5xl
                            md:text-6xl
                            font-black
                            leading-tight
                            text-white
                        "
                        >
                            Creá ligas,
                            <br />
                            competí y escalá rankings.
                        </h1>

                        {/* subtitle */}
                        <p
                            className="
                            mt-6
                            text-base
                            sm:text-lg
                            md:text-xl
                            leading-relaxed
                            text-zinc-400
                        "
                        >
                            Unite a ligas públicas o privadas,
                            desafiá a tus amigos y demostrales
                            quién realmente sabe de fútbol.
                        </p>

                        {/* ACTIONS */}
                        <div className="mt-10 flex flex-col sm:flex-row gap-4">

                            <button
                                onClick={() =>
                                    setShowCreateModal(true)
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
                                text-black
                                font-semibold
                                transition-all
                                duration-300
                                hover:scale-105
                                hover:bg-zinc-200
                                hover:cursor-pointer
                                w-full sm:w-auto
                            "
                            >
                                Crear liga
                            </button>

                            <button
                                onClick={() =>
                                    setShowJoinModal(true)
                                }
                                className="
                                inline-flex
                                items-center
                                justify-center
                                gap-3
                                rounded-2xl
                                border
                                border-purple-400/20
                                bg-purple-400/10
                                px-6
                                py-4
                                font-semibold
                                text-purple-300
                                transition-all
                                duration-300
                                hover:scale-105
                                hover:bg-purple-400/20
                                hover:cursor-pointer
                                w-full sm:w-auto
                            "
                            >
                                Unirse con código
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* MIS LIGAS */}
            <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                        <h2 className="text-2xl font-bold">
                            Mis ligas
                        </h2>

                        <span className="text-zinc-500 text-sm">
                            {myLeagues.length} ligas
                        </span>
                    </div>

                    {myLeagues.length === 0 ? (
                        <div
                            className="
                            border border-dashed border-white/10
                            rounded-3xl
                            p-6 sm:p-10
                            text-center
                            text-sm sm:text-base
                            text-zinc-500
                        "
                        >
                            Todavía no participás en ninguna liga.
                        </div>
                    ) : (
                        <div
                            className="
                            grid
                            grid-cols-1
                            md:grid-cols-2
                            xl:grid-cols-3
                            gap-4 sm:gap-6
                        "
                        >
                            {myLeagues.map((league) => (
                                <LeagueCard
                                    key={league.id}
                                    league={league}
                                    isMember={true}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* EXPLORAR */}
            <section className="px-4 sm:px-6 lg:px-10 pb-16 sm:pb-20">
                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                        <h2 className="text-2xl font-bold">
                            Explorar ligas públicas
                        </h2>

                        <span className="text-zinc-500 text-sm">
                            {filteredPublicLeagues.length} disponibles
                        </span>
                    </div>

                    {filteredPublicLeagues.length === 0 ? (
                        <div
                            className="
                            border border-dashed border-white/10
                            rounded-3xl
                            p-6 sm:p-10
                            text-center
                            text-sm sm:text-base
                            text-zinc-500
                        "
                        >
                            No hay ligas públicas disponibles.
                        </div>
                    ) : (
                        <div
                            className="
                            grid
                            grid-cols-1
                            md:grid-cols-2
                            xl:grid-cols-3
                            gap-4 sm:gap-6
                        "
                        >
                            {filteredPublicLeagues.map((league) => (
                                <LeagueCard
                                    key={league.id}
                                    league={league}
                                    isMember={false}
                                    onJoin={joinPublicLeague}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* MODALS */}
            <CreateLeagueModal
                open={showCreateModal}
                onClose={() =>
                    setShowCreateModal(false)
                }
                onLeagueCreated={() => {
                    fetchMyLeagues();
                    fetchPublicLeagues();
                }}
            />

            <JoinLeagueModal
                open={showJoinModal}
                onClose={() =>
                    setShowJoinModal(false)
                }
                onLeagueJoined={() => {
                    fetchMyLeagues();
                    fetchPublicLeagues();
                }}
            />
        </div>
    );
}