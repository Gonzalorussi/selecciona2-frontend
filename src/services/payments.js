import api from "../api/api";
import { auth } from "./firebase";

export async function becomePro() {
  try {
    const token =
      await auth.currentUser.getIdToken();
      
    const response = await api.post(
      "/payments/create-preference",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    window.location.href =
      response.data.init_point;
  } catch (error) {
    console.error(error);
  }
}