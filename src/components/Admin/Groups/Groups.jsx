import { useEffect, useState } from "react";
import api from "../../../api/api";
import GroupTable from "./GroupsTable";

export default function Groups() {
  const [groups, setGroups] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGroups();
  }, []);

  async function fetchGroups() {
    try {
      const { data } = await api.get("/groups");
      setGroups(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p className="text-white">Cargando grupos...</p>;

  return (
    <div className="space-y-10 pt-24 lg:pt-28">
      {Object.entries(groups).map(([groupName, teams]) => (
        <GroupTable
          key={groupName}
          name={groupName}
          teams={teams}
        />
      ))}
    </div>
  );
}