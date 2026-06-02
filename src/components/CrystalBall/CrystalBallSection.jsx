import CrystalBallCard from "./CrystalBallCard";

export default function CrystalBallSection({ questions, onQuestionClick, answers, }) {
    return (
        <section
            id="crystal-ball-questions"
            className="
                max-w-7xl
                mx-auto
            "
        >
            <div
                className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    xl:grid-cols-3
                    gap-6
                "
            >
                {questions.map((question) => (
                    <CrystalBallCard
                        key={question.id}
                        question={question}
                        answer={
                            answers[question.id]
                        }
                        onClick={() =>
                            onQuestionClick(question)
                        }
                    />
                ))}
            </div>
        </section>
    );
}