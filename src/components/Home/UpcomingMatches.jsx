import { useEffect, useState } from "react";
import api from "../../api/api";
import MatchCard from "./MatchCard";

export default function UpcomingMatches() {
  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [matchesRes, teamsRes] = await Promise.all([
        api.get("/matches/upcoming"),
        api.get("/teams"),
      ]);

      setMatches(matchesRes.data.slice(0, 4));
      setTeams(teamsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getTeam = (name) => {
    return teams.find((team) => team.nombre === name);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-cyan-400 font-medium text-sm sm:text-base mb-2">
              Mundial 2026
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Próximos partidos
            </h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 m:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              homeTeam={getTeam(match.homeTeam)}
              awayTeam={getTeam(match.awayTeam)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}