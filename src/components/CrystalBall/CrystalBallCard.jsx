export default function CrystalBallCard({
    question,
    answer,
    onClick,
}) {

    function getAnswerText() {

        if (!answer) {
            return null;
        }

        if (typeof answer === "string") {
            return answer;
        }

        return (
            answer.texto ||
            answer.name ||
            answer.teamName ||
            "Respondida"
        );
    }

    return (
        <div
            onClick={onClick}
            className="
                rounded-2xl
                border
                border-white/5
                bg-zinc-900/40
                overflow-hidden
                cursor-pointer
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:border-fuchsia-400/20
            "
        >
            <div
                className="
                    h-48
                    bg-zinc-800
                    overflow-hidden
                "
            >
                {question.imagen && (
                    <img
                        src={question.imagen}
                        alt={question.pregunta}
                        className="
                            w-full
                            h-full
                            object-cover
                        "
                    />
                )}
            </div>

            <div className="p-5 flex flex-col h-[240px]">

                <h3
                    className="
                        text-lg
                        font-bold
                        text-white
                    "
                >
                    {question.pregunta}
                </h3>

                <p
                    className="
                        mt-3
                        text-sm
                        text-zinc-400
                    "
                >
                    {question.puntos} puntos
                </p>

                <div className="mt-auto">

                    {answer && (
                        <div
                            className="
                                mb-3
                                rounded-xl
                                border
                                border-green-500/20
                                bg-green-500/10
                                p-3
                                flex
                                items-center
                                justify-between
                                gap-3
                            "
                        >
                            <p
                                className="
                                    text-xs
                                    text-green-400
                                    whitespace-nowrap
                                "
                            >
                                ✓ Respondida
                            </p>

                            <p
                                className="
                                    text-sm
                                    text-white
                                    truncate
                                "
                            >
                                {getAnswerText()}
                            </p>
                        </div>
                    )}

                    <button
                        className="
                            w-full
                            rounded-xl
                            bg-white
                            py-3
                            text-black
                            font-semibold
                        "
                    >
                        {
                            answer
                                ? "Modificar"
                                : "Responder"
                        }
                    </button>

                </div>

            </div>
        </div>
    );
}