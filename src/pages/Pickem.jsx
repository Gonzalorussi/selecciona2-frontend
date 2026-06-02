import { useEffect, useState, useMemo } from "react";

import { auth } from "../services/firebase";
import { useAuth } from "../hooks/useAuth";

import api from "../api/api";

import PickemHero from "../components/Pickem/PickemHero";
import PickemStats from "../components/Pickem/PickemStats";
import StageSection from "../components/Pickem/StageSection";

export default function Pickem() {
    const [matches, setMatches] = useState([]);
    const [predictions, setPredictions] = useState({});
    const [draftPredictions, setDraftPredictions] = useState({});
    const [savingMatchId, setSavingMatchId] = useState(null);
    const [savedMatchId, setSavedMatchId] = useState(null);
    const [teams, setTeams] = useState([]);
    const [position, setPosition] = useState(null);
    const [rankingMovement, setRankingMovement] = useState(0);

    const { user } = useAuth();

    useEffect(() => {
        fetchTeams();
        fetchMatches();
        fetchMyPicks();
    }, []);

    useEffect(() => {
        if (!user?.uid) return;
        fetchRanking();
    }, [user]);

    async function fetchRanking() {
        try {
            const { data } = await api.get("/users/leaderboard");

            const index = data.findIndex(
                (u) => u.uid === user.uid
            );

            const currentPosition =
                index !== -1 ? index + 1 : null;

            if (currentPosition) {

                const previousPosition =
                    Number(
                        localStorage.getItem(
                            "previousRankingPosition"
                        )
                    );

                if (previousPosition) {
                    setRankingMovement(
                        previousPosition - currentPosition
                    );
                }

                localStorage.setItem(
                    "previousRankingPosition",
                    currentPosition
                );
            }

            setPosition(currentPosition);

        } catch (error) {
            console.error(error);
        }
    }

    async function fetchTeams() {
        try {
            const { data } = await api.get("/teams");
            setTeams(data);
        } catch (error) {
            console.error(error);
        }
    }

    async function fetchMatches() {
        try {
            const { data } = await api.get("/matches");
            setMatches(data);
        } catch (error) {
            console.error(error);
        }
    }

    async function fetchMyPicks() {
        try {
            const token = await auth.currentUser.getIdToken();

            const { data } = await api.get("/picks/me", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const fetchedPredictions = data.predictions || {};

            setPredictions(fetchedPredictions);
            setDraftPredictions(fetchedPredictions);
        } catch (error) {
            console.error(error);
        }
    }

    function calculateResult(homeScore, awayScore) {
        if (homeScore > awayScore) return "home";
        if (awayScore > homeScore) return "away";
        return "draw";
    }

    function handleDraftChange(matchId, field, value) {
        const currentPrediction = draftPredictions[matchId] || {
            homeScore: 0,
            awayScore: 0,
        };

        const updatedPrediction = {
            ...currentPrediction,
            [field]: Number(value),
        };

        updatedPrediction.result = calculateResult(
            updatedPrediction.homeScore,
            updatedPrediction.awayScore
        );

        setDraftPredictions({
            ...draftPredictions,
            [matchId]: updatedPrediction,
        });

        setSavedMatchId(null);
    }

    async function handleSaveProPick(matchId) {
        try {
            setSavingMatchId(matchId);

            const updatedPredictions = {
                ...predictions,
                [matchId]: draftPredictions[matchId],
            };

            const token = await auth.currentUser.getIdToken();

            await api.post(
                "/picks",
                { predictions: updatedPredictions },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setPredictions(updatedPredictions);
            setSavedMatchId(matchId);
        } catch (error) {
            console.error(error);
        } finally {
            setSavingMatchId(null);
        }
    }

    async function handlePick(matchId, result, homeScore = null, awayScore = null) {
        try {
            const updatedPredictions = {
                ...predictions,
                [matchId]: { result, homeScore, awayScore },
            };

            setPredictions(updatedPredictions);

            const token = await auth.currentUser.getIdToken();

            await api.post(
                "/picks",
                { predictions: updatedPredictions },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
        } catch (error) {
            console.error(error);
        }
    }

    const stats = useMemo(() => {
        let total = 0;
        let pending = 0;
        let correct = 0;

        for (const match of matches) {
            const pred = predictions[match.id];

            if (!pred) {
                pending++;
                continue;
            }

            total++;

            if (match.result) {
                if (pred.result === match.result) {
                    correct++;
                }
            }
        }

        return {
            total,
            pending,
            correct,
            accuracy: total ? Math.round((correct / total) * 100) : 0,
        };
    }, [matches, predictions]);

    function getTeam(teamName) {
        return teams.find((t) => t.nombre === teamName);
    }

    const groupedMatches = matches.reduce((acc, match) => {
        const stage = match.stage || "Other";
        const group = match.group || "No Group";

        if (!acc[stage]) acc[stage] = {};
        if (!acc[stage][group]) acc[stage][group] = [];

        acc[stage][group].push(match);
        return acc;
    }, {});

    return (
        <div className="min-h-screen w-full overflow-hidden">

            <PickemHero />

            <div className="px-4 sm:px-6 lg:px-8">
                <PickemStats
                    user={user}
                    stats={stats}
                    position={position}
                    rankingMovement={rankingMovement}
                />
            </div>

            <div className="space-y-8 sm:space-y-10 px-4 sm:px-6 lg:px-8 pb-16">
                {Object.entries(groupedMatches).map(([stage, groups]) => (
                    <StageSection
                        key={stage}
                        stage={stage}
                        groups={groups}
                        predictions={predictions}
                        draftPredictions={draftPredictions}
                        user={user}
                        onPick={handlePick}
                        onDraftChange={handleDraftChange}
                        onSaveProPick={handleSaveProPick}
                        savingMatchId={savingMatchId}
                        savedMatchId={savedMatchId}
                        getTeam={getTeam}
                    />
                ))}
            </div>
        </div>
    );
}