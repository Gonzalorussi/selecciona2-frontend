import axios from "axios";
import { auth } from "../services/firebase";

const api = axios.create({
  baseURL: "https://selecciona2-api-1001848154161.southamerica-east1.run.app/api",
});

api.interceptors.request.use(
  async (config) => {
    const user = auth.currentUser;

    if (user) {
      const token =
        await user.getIdToken();

      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  }
);
export default api;