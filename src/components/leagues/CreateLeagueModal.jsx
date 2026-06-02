import { useState } from "react";
import {
    ref,
    uploadBytes,
    getDownloadURL,
} from "firebase/storage";

import Swal from "sweetalert2";

import { storage, auth } from "../../services/firebase";
import api from "../../api/api";

export default function CreateLeagueModal({
    open,
    onClose,
    onLeagueCreated,
}) {
    const [leagueName, setLeagueName] =
        useState("");

    const [description, setDescription] =
        useState("");

    const [isPrivate, setIsPrivate] =
        useState(true);

    const [imageFile, setImageFile] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    if (!open) return null;

    async function handleCreateLeague() {
        try {
            if (!leagueName.trim()) {
                return Swal.fire({
                    icon: "warning",
                    title: "Nombre requerido",
                    text: "Debes ingresar un nombre para la liga",
                    background: "#09090b",
                    color: "#fff",
                });
            }

            setLoading(true);

            let imageUrl = "";

            // VALIDACIONES
            if (imageFile) {
                if (
                    !imageFile.type.startsWith(
                        "image/"
                    )
                ) {
                    return Swal.fire({
                        icon: "error",
                        title: "Archivo inválido",
                        text: "Solo puedes subir imágenes",
                        background: "#09090b",
                        color: "#fff",
                    });
                }

                if (
                    imageFile.size >
                    3 * 1024 * 1024
                ) {
                    return Swal.fire({
                        icon: "error",
                        title:
                            "Imagen demasiado pesada",
                        text:
                            "La imagen no puede superar los 3MB",
                        background: "#09090b",
                        color: "#fff",
                    });
                }

                // SUBIDA A STORAGE
                const imageRef = ref(
                    storage,
                    `league-images/${Date.now()}-${imageFile.name}`
                );

                await uploadBytes(
                    imageRef,
                    imageFile
                );

                imageUrl =
                    await getDownloadURL(imageRef);
            }

            const token =
                await auth.currentUser.getIdToken();

            const response = await api.post(
                "/leagues",
                {
                    name: leagueName,
                    description,
                    imageUrl,
                    isPrivate,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const { code } = response.data;

            await Swal.fire({
                icon: "success",
                title: "Liga creada 🏆",
                html: `
                <p style="margin-bottom:16px;">
                    Tu liga fue creada correctamente.
                </p>

                ${isPrivate
                        ? `
                        <p style="margin-bottom:8px;">
                            Compartí este código con tus amigos:
                        </p>

                        <div style="
                            font-size:32px;
                            font-weight:800;
                            letter-spacing:6px;
                            padding:16px;
                            border-radius:16px;
                            background:#18181b;
                            color:white;
                        ">
                            ${code}
                        </div>
                        `
                        : `
                        <p>
                            Tu liga ya aparece en explorar ligas 🌍
                        </p>
                        `
                    }
            `,
                confirmButtonText: isPrivate
                    ? "Copiar código"
                    : "Continuar",
                showCancelButton: isPrivate,
                cancelButtonText: "Cerrar",
                confirmButtonColor: "#06b6d4",
                background: "#09090b",
                color: "#fff",
            }).then((result) => {
                if (
                    result.isConfirmed &&
                    isPrivate
                ) {
                    navigator.clipboard.writeText(
                        code
                    );

                    Swal.fire({
                        toast: true,
                        position: "top-end",
                        icon: "success",
                        title: "Código copiado",
                        showConfirmButton: false,
                        timer: 2000,
                        background: "#18181b",
                        color: "#fff",
                    });
                }
            });

            setLeagueName("");
            setDescription("");
            setImageFile(null);
            setIsPrivate(true);

            onLeagueCreated();
            onClose();

        } catch (error) {
            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text:
                    "No se pudo crear la liga",
                background: "#09090b",
                color: "#fff",
            });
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
            w-full max-w-lg
            max-h-[90vh]
            overflow-y-auto
            rounded-2xl md:rounded-3xl
            border border-white/10
            bg-zinc-900
            p-5 sm:p-6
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
                            Crear liga
                        </h2>

                        <p className="
                        mt-2
                        text-sm
                        text-zinc-500
                    ">
                            Armá tu propia competencia
                            para el Mundial 2026.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="
                        shrink-0
                        w-10 h-10
                        rounded-xl
                        bg-white/5
                        text-zinc-400
                        transition
                        hover:bg-white/10
                        hover:text-white
                    "
                    >
                        ✕
                    </button>
                </div>

                {/* FORM */}
                <div className="space-y-4">

                    {/* NAME */}
                    <div>
                        <label className="
                        block
                        text-sm
                        text-zinc-400
                        mb-2
                    ">
                            Nombre
                        </label>

                        <input
                            type="text"
                            value={leagueName}
                            onChange={(e) =>
                                setLeagueName(
                                    e.target.value
                                )
                            }
                            placeholder="Ej: Los pibes del barrio"
                            className="
                            w-full
                            rounded-xl
                            border border-white/10
                            bg-zinc-800
                            px-4 py-3
                            text-white
                            outline-none
                            transition
                            focus:border-cyan-500
                        "
                        />
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                        <label className="
                        block
                        text-sm
                        text-zinc-400
                        mb-2
                    ">
                            Descripción
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) =>
                                setDescription(
                                    e.target.value
                                )
                            }
                            placeholder="Contale a los demás de qué se trata la liga..."
                            rows={4}
                            className="
                            w-full
                            resize-none
                            rounded-xl
                            border border-white/10
                            bg-zinc-800
                            px-4 py-3
                            text-white
                            outline-none
                            transition
                            focus:border-cyan-500
                        "
                        />
                    </div>

                    {/* IMAGE */}
                    <div>
                        <label className="
                        block
                        text-sm
                        text-zinc-400
                        mb-2
                    ">
                            Imagen de la liga
                        </label>

                        <label className="
                        flex flex-col
                        items-center justify-center
                        gap-2
                        rounded-2xl
                        border border-dashed border-white/10
                        bg-white/[0.02]
                        px-4 py-6
                        text-center
                        cursor-pointer
                        transition
                        hover:bg-white/[0.04]
                    ">
                            <span className="
                            text-sm
                            text-zinc-300
                        ">
                                Seleccionar imagen
                            </span>

                            <span className="
                            text-xs
                            text-zinc-500
                        ">
                                PNG, JPG o WEBP
                            </span>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setImageFile(
                                        e.target.files[0]
                                    )
                                }
                                className="hidden"
                            />
                        </label>

                        {imageFile && (
                            <p className="
                            mt-2
                            text-xs
                            text-cyan-400
                            truncate
                        ">
                                {imageFile.name}
                            </p>
                        )}
                    </div>

                    {/* PRIVATE */}
                    <label className="
                    flex items-center
                    gap-3
                    rounded-xl
                    border border-white/5
                    bg-white/[0.02]
                    px-4 py-3
                    text-zinc-300
                ">
                        <input
                            type="checkbox"
                            checked={isPrivate}
                            onChange={(e) =>
                                setIsPrivate(
                                    e.target.checked
                                )
                            }
                            className="
                            w-4 h-4
                            accent-cyan-500
                        "
                        />

                        Liga privada
                    </label>

                    {/* ACTIONS */}
                    <div className="
                    flex flex-col-reverse
                    sm:flex-row
                    sm:justify-end
                    gap-3
                    pt-4
                ">

                        <button
                            onClick={onClose}
                            className="
                            w-full sm:w-auto
                            px-5 py-3
                            rounded-xl
                            bg-zinc-800
                            transition
                            hover:bg-zinc-700
                        "
                        >
                            Cancelar
                        </button>

                        <button
                            onClick={
                                handleCreateLeague
                            }
                            disabled={loading}
                            className="
                            w-full sm:w-auto
                            px-5 py-3
                            rounded-xl
                            bg-cyan-500
                            font-semibold
                            text-black
                            transition
                            hover:bg-cyan-400
                            disabled:opacity-50
                        "
                        >
                            {loading
                                ? "Creando..."
                                : "Crear liga"}
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}