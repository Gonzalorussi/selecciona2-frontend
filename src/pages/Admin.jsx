import { useState } from "react";

import AdminSidebar from "../components/Admin/AdminSidebar";
import AdminHero from "../components/Admin/AdminHero";
import Teams from "../components/Admin/Teams/Teams";
import Groups from "../components/Admin/Groups/Groups";
import Players from "../components/Admin/Players/Players";

import Matches from "../components/Admin/Matches";
import CloseRound from "../components/Admin/CloseRound";

export default function Admin() {
  const [tab, setTab] = useState("matches");

  function renderContent() {
    switch (tab) {
      case "matches":
        return <Matches />;

      case "close":
        return <CloseRound />;

      case "teams":
        return <Teams />;

      case "groups":
        return <Groups />;
      case "players":
        return <Players />;
        
      case "stats":
        return (
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              p-10
            "
          >
            {/* glow */}
            <div
              className="
                absolute
                -top-24
                right-0
                w-72
                h-72
                rounded-full
                bg-purple-500/10
                blur-3xl
              "
            />

            <div className="relative z-10">
              <span
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-yellow-400/20
                  bg-yellow-500/10
                  px-4
                  py-1
                  text-sm
                  font-semibold
                  text-yellow-300
                "
              >
                🚧 En desarrollo
              </span>

              <h2
                className="
                  mt-6
                  text-3xl
                  md:text-4xl
                  font-black
                "
              >
                Esta sección
                <br />
                todavía está en construcción.
              </h2>

              <p
                className="
                  mt-4
                  max-w-2xl
                  text-zinc-400
                  leading-relaxed
                "
              >
                Próximamente vas a poder administrar
                estadísticas, grupos, equipos y jugadores
                desde este panel.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      {/* cinematic background */}
      <div
        className="
          fixed
          inset-0
          pointer-events-none
          overflow-hidden
        "
      >
        <div
          className="
            absolute
            top-0
            right-0
            w-[700px]
            h-[700px]
            rounded-full
            bg-purple-500/10
            blur-3xl
          "
        />

        <div
          className="
            absolute
            bottom-0
            left-0
            w-[600px]
            h-[600px]
            rounded-full
            bg-cyan-500/5
            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 flex">

        {/* SIDEBAR */}
        <AdminSidebar
          tab={tab}
          setTab={setTab}
        />

        {/* CONTENT */}
        <main
          className="
            flex-1
            min-w-0
          "
        >
          <div
            className="
              max-w-7xl
              mx-auto
              px-4
              md:px-6
              lg:px-10
              pt-28
              pb-16
            "
          >

            {/* HERO */}
            <AdminHero />

            {/* PAGE CONTENT */}
            <div className="mt-10">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}