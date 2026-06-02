export default function NumberQuestion({
    question,
    value,
    onChange,
}) {
    return (
        <div className="mt-6 space-y-3">

            {question.opciones?.map(
                (option) => (
                    <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                            onChange({
                                id: option.id,
                                texto: option.texto,
                            })
                        }
                        className={`
                            w-full
                            rounded-xl
                            border
                            px-4
                            py-4
                            text-left
                            transition-all
                            hover:cursor-pointer

                            ${
                                value?.id === option.id
                                    ? "border-fuchsia-400 bg-fuchsia-400/10 text-fuchsia-300"
                                    : "border-white/10 bg-zinc-800 text-white hover:border-white/20"
                            }
                        `}
                    >
                        {option.texto}
                    </button>
                )
            )}

        </div>
    );
}