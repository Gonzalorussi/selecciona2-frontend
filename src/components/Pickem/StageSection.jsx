import GroupSection from "./GroupSection.jsx";

export default function StageSection({
  stage,
  groups,
  getTeam,
  ...props
}) {
  return (
    <div className="space-y-6 md:space-y-8 px-4 sm:px-6 lg:px-10">

      <h2
        className="
        text-2xl
        sm:text-3xl
        font-bold
        text-white
        break-words
      "
      >
        {stage}
      </h2>

      {Object.entries(groups)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([group, matches]) => (
          <GroupSection
            key={group}
            group={group}
            matches={matches}
            getTeam={getTeam}
            {...props}
          />
        ))}
    </div>
  );
}