import {
    useEffect,
    useState,
} from "react";

import {
    useParams,
} from "react-router-dom";

import { auth } from "../services/firebase";
import { useNavigate } from "react-router-dom";

import api from "../api/api";

import LeagueHero from "../components/leagues/LeagueHero";
import LeagueLeaderboard from "../components/leagues/LeagueLeaderboard";
import LeagueActivityFeed from "../components/leagues/LeagueActivityFeed";

export default function LeagueDetail() {
    const navigate = useNavigate();
    const { leagueId } = useParams();

    const [activities, setActivities] =
        useState([]);

    const [league, setLeague] =
        useState(null);

    async function fetchActivities() {
        try {
            const token =
                await auth.currentUser.getIdToken();

            const { data } = await api.get(
                `/leagues/${leagueId}/activities`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setActivities(data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchLeague();
        fetchActivities();
    }, []);

    async function fetchLeague() {
        try {
            const token =
                await auth.currentUser.getIdToken();

            const { data } = await api.get(
                `/leagues/${leagueId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setLeague(data);
        } catch (error) {
            console.error(error);
        }
    }

    if (!league) {
        return (
            <div className="p-10">
                Loading...
            </div>
        );
    }

    async function leaveLeague() {
        try {
            const token =
                await auth.currentUser.getIdToken();

            await api.post(
                `/leagues/${league.id}/leave`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            navigate("/ligas");
        } catch (error) {
            console.error(error);
        }
    }

    async function deleteLeague() {
        try {
            const confirmed = confirm(
                "¿Eliminar liga?"
            );

            if (!confirmed) {
                return;
            }

            const token =
                await auth.currentUser.getIdToken();

            await api.delete(
                `/leagues/${league.id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            navigate("/ligas");
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div
            className="
            min-h-screen
            px-4
            sm:px-6
            lg:px-8
            xl:px-10
            pt-28
            sm:pt-32
            pb-10
            space-y-8
            sm:space-y-10
        "
        >
            <LeagueHero
                league={league}
                onDelete={deleteLeague}
                onLeave={leaveLeague}
            />

            <LeagueLeaderboard
                members={league.members}
            />

            <LeagueActivityFeed
                activities={activities}
            />
        </div>
    );
}