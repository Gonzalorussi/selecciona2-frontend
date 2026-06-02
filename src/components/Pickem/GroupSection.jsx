import FreePredictionCard from "./FreePredictionCard";
import ProPredictionCard from "./ProPredictionCard";

export default function GroupSection({
    group,
    matches,
    user,
    predictions,
    draftPredictions,
    onPick,
    onDraftChange,
    onSaveProPick,
    savingMatchId,
    savedMatchId,
    getTeam,
}) {
    return (
        <div
            className="
            rounded-2xl
            border border-white/5
            bg-zinc-900/20
            p-4 sm:p-6
        "
        >

            {/* Header del grupo */}
            <h3 className="text-lg sm:text-xl font-bold text-blue-400 mb-5 sm:mb-6">
                Grupo {group}
            </h3>

            {/* Matches */}
            <div
                className="
                grid
                grid-cols-1
                lg:grid-cols-2
                gap-4
            "
            >

                {matches
                    .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
                    .map((match) => {

                        const isPro = user?.isPro;

                        if (!isPro) {
                            return (
                                <FreePredictionCard
                                    key={match.id}
                                    match={match}
                                    prediction={predictions[match.id]}
                                    onPick={onPick}
                                    homeTeamData={getTeam(match.homeTeam)}
                                    awayTeamData={getTeam(match.awayTeam)}
                                />
                            );
                        }

                        return (
                            <ProPredictionCard
                                key={match.id}
                                match={match}
                                draft={draftPredictions[match.id]}
                                onDraftChange={onDraftChange}
                                onSave={onSaveProPick}
                                saving={savingMatchId === match.id}
                                saved={savedMatchId === match.id}
                                homeTeamData={getTeam(match.homeTeam)}
                                awayTeamData={getTeam(match.awayTeam)}
                            />
                        );
                    })}
            </div>

        </div>
    );
}