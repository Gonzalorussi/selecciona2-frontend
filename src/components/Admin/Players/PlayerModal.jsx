import { useEffect, useState } from "react";

import api from "../../../api/api";

export default function PlayerModal({
    player,
    open,
    onClose,
    onUpdated,
}) {
    const [form, setForm] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!player) return;

        setForm({
            team: player.team || "",
            position: player.position || "",

            shirtNumber:
                player.shirtNumber || 0,

            goals: player.goals || 0,
            assists:
                player.assists || 0,

            penaltiesSaved:
                player.penaltiesSaved || 0,

            cleanSheets:
                player.cleanSheets || 0,

            yellowCards:
                player.yellowCards || 0,

            redCards:
                player.redCards || 0,

            mvp: player.mvp || 0,
        });
    }, [player]);

    if (!open || !player || !form) {
        return null;
    }

    function handleChange(
        field,
        value
    ) {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setSaving(true);

            const { data } = await api.put(
                `/players/${player.firestoreId}`,
                form
            );

            onUpdated?.({
                firestoreId: player.firestoreId,
                ...form,
            });
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    }

    return (
        <div
            className="
                fixed inset-0
                z-[999]
                bg-black/70
                backdrop-blur-sm
                flex items-center
                justify-center
                p-4
            "
        >
            <div
                className="
                    w-full
                    max-w-5xl
                    rounded-3xl
                    border border-white/10
                    bg-zinc-950/95
                    backdrop-blur-xl
                    p-8
                    max-h-[90vh]
                    overflow-y-auto
                "
            >
                <div className="mb-8">

                    <h2
                        className="
                            text-3xl
                            font-black
                        "
                    >
                        {player.name}
                    </h2>

                    <p className="text-zinc-400">
                        Editar jugador
                    </p>

                </div>

                {/* INFO */}
                <div
                    className="
                        grid
                        md:grid-cols-3
                        gap-4
                        mb-8
                    "
                >

                    <InfoCard
                        label="Nacionalidad"
                        value={
                            player.nationality ||
                            "-"
                        }
                    />

                    <InfoCard
                        label="Nacimiento"
                        value={
                            player.dateOfBirth ||
                            "-"
                        }
                    />

                    <InfoCard
                        label="ID"
                        value={
                            player.id || "-"
                        }
                    />

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >

                    <div className="grid md:grid-cols-3 gap-4">

                        <Input
                            label="Equipo"
                            value={form.team}
                            onChange={(v) =>
                                handleChange(
                                    "team",
                                    v
                                )
                            }
                        />

                        <Select
                            label="Posición"
                            value={
                                form.position
                            }
                            onChange={(v) =>
                                handleChange(
                                    "position",
                                    v
                                )
                            }
                        >
                            <option value="">
                                Seleccionar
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
                        </Select>

                        <NumberInput
                            label="Dorsal"
                            value={
                                form.shirtNumber
                            }
                            onChange={(v) =>
                                handleChange(
                                    "shirtNumber",
                                    v
                                )
                            }
                        />

                    </div>

                    <div className="grid md:grid-cols-4 gap-4">

                        <NumberInput
                            label="Goles"
                            value={form.goals}
                            onChange={(v) =>
                                handleChange(
                                    "goals",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="Asistencias"
                            value={
                                form.assists
                            }
                            onChange={(v) =>
                                handleChange(
                                    "assists",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="Penales atajados"
                            value={
                                form.penaltiesSaved
                            }
                            onChange={(v) =>
                                handleChange(
                                    "penaltiesSaved",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="Vallas invictas"
                            value={
                                form.cleanSheets
                            }
                            onChange={(v) =>
                                handleChange(
                                    "cleanSheets",
                                    v
                                )
                            }
                        />

                    </div>

                    <div className="grid md:grid-cols-3 gap-4">

                        <NumberInput
                            label="Amarillas"
                            value={
                                form.yellowCards
                            }
                            onChange={(v) =>
                                handleChange(
                                    "yellowCards",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="Rojas"
                            value={
                                form.redCards
                            }
                            onChange={(v) =>
                                handleChange(
                                    "redCards",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="MVP"
                            value={form.mvp}
                            onChange={(v) =>
                                handleChange(
                                    "mvp",
                                    v
                                )
                            }
                        />

                    </div>

                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                px-5 py-3
                                rounded-xl
                                border border-white/10
                            "
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="
                                px-5 py-3
                                rounded-xl
                                bg-purple-500
                                text-black
                                font-bold
                            "
                        >
                            {saving
                                ? "Guardando..."
                                : "Guardar"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}

function InfoCard({
    label,
    value,
}) {
    return (
        <div
            className="
                rounded-2xl
                bg-black/20
                p-4
            "
        >
            <p
                className="
                    text-xs
                    text-zinc-500
                    mb-1
                "
            >
                {label}
            </p>

            <p className="font-semibold">
                {value}
            </p>
        </div>
    );
}

function Input({
    label,
    value,
    onChange,
}) {
    return (
        <div>
            <label className="block mb-2 text-sm">
                {label}
            </label>

            <input
                value={value}
                onChange={(e) =>
                    onChange(
                        e.target.value
                    )
                }
                className="
                    w-full
                    rounded-xl
                    bg-zinc-900
                    border border-white/10
                    px-4 py-3
                "
            />
        </div>
    );
}

function NumberInput(props) {
    return (
        <Input
            {...props}
            onChange={(v) =>
                props.onChange(
                    Number(v)
                )
            }
        />
    );
}

function Select(props) {
    return (
        <div>
            <label className="block mb-2 text-sm">
                {props.label}
            </label>

            <select
                value={props.value}
                onChange={(e) =>
                    props.onChange(
                        e.target.value
                    )
                }
                className="
                    w-full
                    rounded-xl
                    bg-zinc-900
                    border border-white/10
                    px-4 py-3
                "
            >
                {props.children}
            </select>
        </div>
    );
}