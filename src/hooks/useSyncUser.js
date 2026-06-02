import { useAuth } from "../hooks/useAuth";
import api from "../api/api";
import { auth } from "../services/firebase";

export function useSyncUser() {
  const { refreshUser } = useAuth();

  const sync = async () => {
    const token = await auth.currentUser.getIdToken();

    const { data } = await api.post("/users/sync", {}, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    refreshUser(data);
    return data;
  };

  return { sync };
}