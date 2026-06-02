import { useState } from "react";
import { FaCrown } from "react-icons/fa";

import { becomePro } from "../../services/payments";

export default function ProRequiredModal({
  open,
  onClose,
}) {
  const [loading, setLoading] =
    useState(false);

  if (!open) return null;

  async function handleBecomePro() {
    try {
      setLoading(true);

      await becomePro();

    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/70
      "
    >
      <div
        className="
          w-full max-w-md
          rounded-3xl
          bg-zinc-900
          p-6
        "
      >
        <div className="text-center">

          <FaCrown
            className="
              mx-auto
              text-yellow-400
              text-4xl
            "
          />

          <h2
            className="
              mt-4
              text-2xl
              font-bold
              text-white
            "
          >
            Bola de Cristal PRO
          </h2>

          <p
            className="
              mt-3
              text-zinc-400
            "
          >
            Necesitás una suscripción PRO para realizar predicciones especiales.
          </p>

        </div>

        <div className="mt-6 flex gap-3">

          <button
            onClick={onClose}
            className="
              flex-1
              rounded-xl
              bg-zinc-800
              py-3
              text-white
            "
          >
            Cancelar
          </button>

          <button
            onClick={handleBecomePro}
            disabled={loading}
            className="
              flex-1
              rounded-xl
              bg-yellow-400
              py-3
              font-semibold
              text-black
              hover:cursor-pointer

              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            {
              loading
                ? "Redirigiendo..."
                : "Hacerme PRO"
            }
          </button>

        </div>
      </div>
    </div>
  );
}