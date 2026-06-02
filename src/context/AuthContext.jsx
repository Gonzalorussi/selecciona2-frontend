  import {
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithPopup,
    signOut,
  } from "firebase/auth";

  import {
    createContext,
    useEffect,
    useState,
  } from "react";

  import { auth } from "../services/firebase";

  import api from "../api/api";

  export const AuthContext = createContext();

  const provider = new GoogleAuthProvider();

  export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const loginWithGoogle = async () => {
      await signInWithPopup(auth, provider);
    };

    const logout = async () => {
      await signOut(auth);
    };

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(
        auth,
        async (currentUser) => {
          try {
            if (currentUser) {
              const token =
                await currentUser.getIdToken();

              const response = await api.post(
                "/users/sync",
                {},
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              );
              setUser(response.data);
            }else{
              setUser(null);
            }
          } catch (error) {
            console.error(error);
          } finally {
            setLoading(false);
          }
        }
      );

      return unsubscribe;
    }, []);

    return (
      <AuthContext.Provider
        value={{
          user,
          loginWithGoogle,
          logout,
        }}
      >
        {!loading && children}
      </AuthContext.Provider>
    );
  }