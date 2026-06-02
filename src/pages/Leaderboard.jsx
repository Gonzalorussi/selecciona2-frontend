import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/api";

export default function Leaderboard() {
  const [users, setUsers] =
    useState([]);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  async function fetchLeaderboard() {
    try {
      const { data } = await api.get(
        "/users/leaderboard"
      );

      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="
        min-h-screen
        px-4 sm:px-6 lg:px-10
        pt-32 pb-16
    ">

      {/* HEADER */}
      <div className="
            mb-10
            flex flex-col
            gap-4
            md:flex-row
            md:items-end
            md:justify-between
        ">

        <div>
          <p className="
                    mb-2
                    text-sm
                    font-semibold
                    uppercase
                    tracking-[0.25em]
                    text-cyan-400
                ">
            Mundial 2026
          </p>

          <h1 className="
                    text-4xl md:text-5xl
                    font-black
                    text-white
                ">
            Leaderboard 🏆
          </h1>

          <p className="
                    mt-4
                    max-w-2xl
                    text-zinc-400
                    leading-relaxed
                ">
            Seguimiento global de los mejores analistas
            del Mundial. Sumá puntos, escalá posiciones
            y demostrales quién sabe realmente de fútbol.
          </p>
        </div>

        <div className="
                inline-flex
                items-center
                rounded-2xl
                border border-white/10
                bg-white/[0.03]
                px-5 py-3
                text-sm
                text-zinc-400
            ">
          {users.length} participantes
        </div>
      </div>

      {/* LIST */}
      <div className="space-y-4">

        {users.map((user) => (

          <Link
            key={user.uid}
            to={`/profile/${user.uid}`}
            className="
                        block
                        group
                        rounded-2xl
                        border border-white/5
                        bg-zinc-900/60
                        p-4 sm:p-5

                        transition-all
                        duration-300

                        hover:border-white/10
                        hover:bg-zinc-900
                    "
          >

            <div className="
                        flex flex-col
                        gap-4

                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                    ">

              {/* LEFT */}
              <div className="
                            flex items-center
                            gap-4
                            min-w-0
                            flex-1
                        ">

                {/* POSITION */}
                <div className="
                                w-12
                                shrink-0
                                text-center
                            ">
                  <span className="
                                    text-2xl
                                    font-black
                                    text-zinc-500
                                ">
                    #{user.position}
                  </span>
                </div>

                {/* AVATAR */}
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="
                                    h-12 w-12
                                    sm:h-14 sm:w-14
                                    rounded-full
                                    object-cover
                                    border border-white/10
                                    shrink-0
                                "
                />

                {/* INFO */}
                <div className="min-w-0">

                  <div className="
                                    flex flex-wrap
                                    items-center
                                    gap-2
                                ">

                    <p className="
                                        truncate
                                        text-base sm:text-lg
                                        font-semibold
                                        text-white
                                    ">
                      {user.displayName}
                    </p>

                    {user.isPro && (
                      <span
                        className="
                                                inline-flex
                                                items-center
                                                rounded-full
                                                bg-yellow-400
                                                px-2 py-1
                                                text-[10px]
                                                font-bold
                                                uppercase
                                                tracking-wide
                                                text-black
                                            "
                      >
                        PRO
                      </span>
                    )}
                  </div>

                  <p className="
                                    mt-1
                                    text-sm
                                    text-zinc-500
                                ">
                    Competidor mundial
                  </p>
                </div>
              </div>

              {/* POINTS */}
              <div className="
                            flex items-end
                            justify-between

                            sm:block
                            sm:text-right
                        ">

                <p className="
                                text-3xl
                                font-black
                                text-green-400
                                leading-none
                            ">
                  {user.totalPoints}
                </p>

                <p className="
                                mt-1
                                text-sm
                                text-zinc-500
                            ">
                  puntos
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}