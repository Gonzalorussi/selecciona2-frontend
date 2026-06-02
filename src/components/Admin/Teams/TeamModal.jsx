import { useEffect, useState } from "react";

import api from "../../../api/api";

export default function TeamModal({
    team,
    open,
    onClose,
    onUpdated,
}) {
    const [form, setForm] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!team) return;

        setForm({
            group: team.group || "",

            eliminado:
                team.eliminado || false,

            matchesPlayed:
                team.matchesPlayed || 0,

            wins:
                team.wins || 0,

            draws:
                team.draws || 0,

            losses:
                team.losses || 0,

            goalsFor:
                team.goalsFor || 0,

            goalsAgainst:
                team.goalsAgainst || 0,

            yellowCards:
                team.yellowCards || 0,

            redCards:
                team.redCards || 0,
        });
    }, [team]);

    if (!open || !team || !form) {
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

            await api.put(
                `/teams/${team.id}`,
                form
            );

            onUpdated?.();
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
                    max-w-4xl
                    rounded-3xl
                    border border-white/10
                    bg-zinc-950/95
                    backdrop-blur-xl
                    p-8
                    max-h-[90vh]
                    overflow-y-auto
                    shadow-2xl
                "
            >
                <div className="flex items-center gap-4 mb-8">
                    <img
                        src={team.bandera}
                        alt={team.nombre}
                        className="
            w-14
            h-14
            rounded-xl
            object-cover
            border border-white/10
        "
                    />

                    <div>
                        <h2
                            className="
                text-3xl
                font-black
                text-white
            "
                        >
                            {team.nombre}
                        </h2>

                        <p className="text-zinc-400">
                            Editar estadísticas
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >
                    <div className="grid md:grid-cols-2 gap-4">

                        <Input
                            label="Grupo"
                            value={form.group}
                            onChange={(value) =>
                                handleChange(
                                    "group",
                                    value
                                )
                            }
                        />

                        <Select
                            label="Estado"
                            value={
                                form.eliminado
                                    ? "true"
                                    : "false"
                            }
                            onChange={(value) =>
                                handleChange(
                                    "eliminado",
                                    value ===
                                    "true"
                                )
                            }
                        >
                            <option value="false">
                                En competencia
                            </option>

                            <option value="true">
                                Eliminado
                            </option>
                        </Select>

                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                        <NumberInput
                            label="PJ"
                            value={
                                form.matchesPlayed
                            }
                            onChange={(v) =>
                                handleChange(
                                    "matchesPlayed",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="PG"
                            value={form.wins}
                            onChange={(v) =>
                                handleChange(
                                    "wins",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="PE"
                            value={form.draws}
                            onChange={(v) =>
                                handleChange(
                                    "draws",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="PP"
                            value={form.losses}
                            onChange={(v) =>
                                handleChange(
                                    "losses",
                                    v
                                )
                            }
                        />

                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                        <NumberInput
                            label="GF"
                            value={
                                form.goalsFor
                            }
                            onChange={(v) =>
                                handleChange(
                                    "goalsFor",
                                    v
                                )
                            }
                        />

                        <NumberInput
                            label="GC"
                            value={
                                form.goalsAgainst
                            }
                            onChange={(v) =>
                                handleChange(
                                    "goalsAgainst",
                                    v
                                )
                            }
                        />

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

                    </div>

                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                px-5 py-3
                                rounded-xl
                                border border-white/10
                                text-white
                                hover:bg-white/5
                                transition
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
                                bg-cyan-500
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

function Input({
    label,
    value,
    onChange,
}) {
    return (
        <div>
            <label className="block mb-2 text-sm text-zinc-200">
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
                    text-zinc-200
                "
            />
        </div>
    );
}

function NumberInput({
    label,
    value,
    onChange,
}) {
    return (
        <Input
            label={label}
            value={value}
            onChange={(value) =>
                onChange(
                    Number(value)
                )
            }
        />
    );
}

function Select(props) {
    return (
        <div>
            <label className="block mb-2 text-sm text-zinc-200">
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
                    text-zinc-200
                "
            >
                {props.children}
            </select>
        </div>
    );
}