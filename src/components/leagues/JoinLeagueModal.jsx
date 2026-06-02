import { useState } from "react";

import { auth } from "../../services/firebase";

import api from "../../api/api";

export default function JoinLeagueModal({
    open,
    onClose,
    onLeagueJoined,
}) {
    const [joinCode, setJoinCode] = useState("");
    const [loading, setLoading] = useState(false);

    if (!open) return null;

    async function handleJoinLeague() {
        try {
            setLoading(true);

            const token =
                await auth.currentUser.getIdToken();

            await api.post(
                "/leagues/join",
                {
                    code: joinCode.toUpperCase(),
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setJoinCode("");

            onLeagueJoined?.();
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="
        fixed inset-0 z-50
        bg-black/70 backdrop-blur-sm
        flex items-center justify-center
        p-3 sm:p-4
    ">

            <div className="
            w-full max-w-md
            rounded-2xl md:rounded-3xl
            border border-white/10
            bg-zinc-900
            p-5 sm:p-6 md:p-8
        ">

                {/* HEADER */}
                <div className="
                flex items-start justify-between
                gap-4
                mb-6
            ">

                    <div>
                        <h2 className="
                        text-2xl md:text-3xl
                        font-bold
                        text-white
                    ">
                            Unirse a liga
                        </h2>

                        <p className="
                        mt-2
                        text-sm
                        text-zinc-500
                        leading-relaxed
                    ">
                            Ingresá el código de invitación
                            para sumarte a una liga privada.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="
                        shrink-0
                        w-10 h-10
                        rounded-xl
                        bg-white/5
                        text-zinc-500
                        transition
                        hover:bg-white/10
                        hover:text-white
                    "
                    >
                        ✕
                    </button>
                </div>

                {/* INPUT */}
                <div className="space-y-5">

                    <div>
                        <label className="
                        block
                        text-sm
                        text-zinc-400
                        mb-2
                    ">
                            Código
                        </label>

                        <input
                            value={joinCode}
                            onChange={(e) =>
                                setJoinCode(
                                    e.target.value.toUpperCase()
                                )
                            }
                            placeholder="ABC123"
                            maxLength={6}
                            className="
                            w-full
                            rounded-2xl
                            border border-white/10
                            bg-zinc-800
                            px-4 py-4
                            text-center
                            text-lg
                            font-bold
                            tracking-[0.35em]
                            uppercase
                            text-white
                            outline-none
                            transition
                            placeholder:text-zinc-600
                            focus:border-cyan-400/40
                            focus:bg-zinc-800/80
                        "
                        />

                        <p className="
                        mt-2
                        text-xs
                        text-zinc-500
                    ">
                            Los códigos distinguen mayúsculas automáticamente.
                        </p>
                    </div>

                    {/* ACTIONS */}
                    <div className="
                    flex flex-col-reverse
                    sm:flex-row
                    gap-3
                ">

                        <button
                            onClick={onClose}
                            className="
                            w-full
                            py-3
                            rounded-2xl
                            bg-zinc-800
                            text-white
                            transition
                            hover:bg-zinc-700
                        "
                        >
                            Cancelar
                        </button>

                        <button
                            onClick={handleJoinLeague}
                            disabled={loading}
                            className="
                            w-full
                            rounded-2xl
                            bg-white
                            py-3
                            font-bold
                            text-black
                            transition-all
                            duration-300
                            hover:scale-[1.01]
                            hover:bg-zinc-100
                            disabled:opacity-50
                        "
                        >
                            {loading
                                ? "Uniéndose..."
                                : "Unirse"}
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}