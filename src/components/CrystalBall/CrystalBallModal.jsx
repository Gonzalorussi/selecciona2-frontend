import { useEffect, useState } from "react";

import NumberQuestion from "./Questions/NumberQuestion";
import TeamQuestion from "./Questions/TeamQuestion";
import PlayerQuestion from "./Questions/PlayerQuestion";

export default function CrystalBallModal({
  open,
  question,
  teams,
  players,
  onClose,
  onSave,
}) {
  const [selectedAnswer, setSelectedAnswer] =
    useState(null);

  useEffect(() => {
    setSelectedAnswer(null);
  }, [question]);

  if (!open || !question) {
    return null;
  }

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/70
        p-4
      "
    >
      <div
        className="
          w-full max-w-3xl
          max-h-[85vh]
          rounded-3xl
          bg-zinc-900
          p-6
          flex
          flex-col
        "
      >
        <h2
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          {question.pregunta}
        </h2>

        <p
          className="
            mt-2
            text-sm
            text-fuchsia-300
          "
        >
          Vale {question.puntos} puntos
        </p>

        <div
          className="
            flex-1
            overflow-y-auto
            pr-2
          "
        >

          {question.tipo === "numero" && (
            <NumberQuestion
              question={question}
              value={selectedAnswer}
              onChange={setSelectedAnswer}
            />
          )}

          {question.tipo === "equipo" && (
            <TeamQuestion
              teams={teams}
              value={selectedAnswer}
              onChange={setSelectedAnswer}
            />
          )}

          {question.tipo === "jugador" && (
            <PlayerQuestion
              teams={teams}
              players={players}
              value={selectedAnswer}
              onChange={setSelectedAnswer}
            />
        )}
        </div>

        <div className="mt-8 flex gap-3">

          <button
            onClick={onClose}
            className="
              flex-1
              rounded-xl
              bg-zinc-800
              py-3
              text-white
              hover:bg-zinc-700
              transition-all
              hover:cursor-pointer
            "
          >
            Cancelar
          </button>

          <button
            disabled={!selectedAnswer}
            onClick={() =>
              onSave(
                question.id,
                selectedAnswer
              )
            }
            className="
              flex-1
              rounded-xl
              bg-fuchsia-500
              py-3
              font-semibold
              text-black
              transition-all
              hover:bg-fuchsia-400
              hover:cursor-pointer
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            Guardar respuesta
          </button>

        </div>
      </div>
    </div>
  );
}