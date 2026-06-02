import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../api/api";

import ProfileHero from "../components/profile/ProfileHero";
import ProfileStats from "../components/profile/ProfileStats";
import ProfileLeagues from "../components/profile/ProfileLeagues";
import ProfileAchievements from "../components/profile/ProfileAchievements";
import ProfilePerformance from "../components/profile/ProfilePerformance";
import ProfileRankingHistory from "../components/profile/ProfileRankingChart";

export default function Profile() {

    const { uid } = useParams();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, [uid]);

    async function fetchProfile() {
        try {
            const { data } = await api.get(`/users/profile/${uid}`);

            setUser(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Cargando perfil...
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Usuario no encontrado
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950">

            <ProfileHero
                user={user}
            />

            <ProfileStats
                stats={user}
            />

            <ProfileLeagues
                leagues={user.leagues || []}
            />

            <ProfileAchievements
                achievements={user.achievements || []}
            />

            <ProfilePerformance
                stats={user}
            />

            <ProfileRankingHistory
                history={user.rankingHistory || []}
            />
        </div>
    );
}