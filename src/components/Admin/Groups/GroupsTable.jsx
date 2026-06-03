export default function GroupTable({ name, teams }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
      
      {/* header */}
      <div className="p-4 border-b border-white/10">
        <h2 className="text-xl font-black">
          Grupo {name}
        </h2>
      </div>

      {/* table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-zinc-400 border-b border-white/10">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Equipo</th>
              <th className="p-3">Pts</th>              
              <th className="p-3">PJ</th>
              <th className="p-3">G</th>
              <th className="p-3">E</th>
              <th className="p-3">P</th>
              <th className="p-3">DG</th>
              <th className="p-3">GF</th>
              <th className="p-3">GC</th>
              <th className="p-3">🟨</th>
              <th className="p-3">🟥</th>
            </tr>
          </thead>

          <tbody>
            {teams.map((t, i) => (
              <tr
                key={t.id}
                className="border-b border-white/5 hover:bg-white/5"
              >
                <td className="p-3 font-bold">
                  {i + 1}
                </td>

                <td className="p-3 flex items-center gap-2">
                  <img
                    src={t.bandera}
                    className="w-6 h-4 rounded-sm object-cover"
                  />
                  <span>{t.slug || t.nombre}</span>
                </td>
                
                <td className="font-bold text-cyan-300 p-3">
                  {t.points}
                </td>
                <td className="p-3">{t.matchesPlayed}</td>
                <td className="p-3">{t.wins}</td>
                <td className="p-3">{t.draws}</td>
                <td className="p-3">{t.losses}</td>
                <td className="p-3">{t.goalDiff}</td>
                <td className="p-3">{t.goalsFor}</td>
                <td className="p-3">{t.goalsAgainst}</td>
                <td className="p-3">{t.yellowCards}</td>
                <td className="p-3">{t.redCards}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}