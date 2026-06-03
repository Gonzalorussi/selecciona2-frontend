import { useState, useEffect } from "react";

import { auth } from "../services/firebase";

import CrystalBallHero from "../components/CrystalBall/CrystalBallHero";
import CrystalBallCountdown from "../components/CrystalBall/CrystalBallCountdown";
import CrystalBallSection from "../components/CrystalBall/CrystalBallSection";
import CrystalBallModal from "../components/CrystalBall/CrystalBallModal";
import ProRequiredModal from "../components/CrystalBall/ProRequiredModal";

import api from "../api/api";
import { useAuth } from "../hooks/useAuth";

const LOCK_DATE =
  new Date("2026-06-11T16:00:00-03:00");

export default function CrystalBall() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [showProModal, setShowProModal] = useState(false);
  const [answers, setAnswers] = useState({});
  const [teams, setTeams] = useState([]);
  const [players, setPlayers] = useState([]);

  const { user } = useAuth();

  const isLocked =
    new Date() >= LOCK_DATE;

  useEffect(() => {
    fetchQuestions();
    fetchTeams();
    fetchPlayers();

    if (user) {
      fetchMyPredictions();
    }
  }, [user]);

  async function fetchQuestions() {
    try {
      const { data } = await api.get(
        "/crystal-ball/questions"
      );

      setQuestions(data);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchTeams() {
    try {
      const { data } = await api.get(
        "/teams"
      );

      setTeams(data);

    } catch (error) {
      console.error(error);
    }
  }

  async function fetchPlayers() {

    const cachedPlayers =
      localStorage.getItem(
        "players-options"
      );

    if (cachedPlayers) {

      setPlayers(
        JSON.parse(
          cachedPlayers
        )
      );

      return;
    }
    try {
      const { data } =
        await api.get("/players");

      setPlayers(data);

      localStorage.setItem(
        "players-options",
        JSON.stringify(data)
      );

    } catch (error) {
      console.error(error);
    }
  }

  async function fetchMyPredictions() {
    try {
      const token =
        await auth.currentUser.getIdToken();

      const { data } = await api.get(
        "/crystal-ball/me",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setAnswers(
        data.predictions || {}
      );

    } catch (error) {
      console.error(error);
    }
  }

  function handleQuestionClick(question) {

    if (isLocked) {
      return;
    }

    if (!user?.isPro) {
      setShowProModal(true);
      return;
    }

    setSelectedQuestion(question);
    setShowQuestionModal(true);
  }

  async function handleSaveAnswer(
    questionId,
    answer
  ) {
    if (isLocked) {
      return;
    }

    try {

      const updatedAnswers = {
        ...answers,
        [questionId]: answer,
      };

      setAnswers(updatedAnswers);

      const token =
        await auth.currentUser.getIdToken();

      await api.post(
        "/crystal-ball",
        {
          predictions:
            updatedAnswers,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setShowQuestionModal(false);
      setSelectedQuestion(null);

    } catch (error) {
      console.error(error);
    }
  }

  if (loading) {
    return (
      <div className="text-center py-20 text-zinc-400">
        Cargando preguntas...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-hidden">

      <CrystalBallHero />

      <div className="px-4 sm:px-6 lg:px-8">
        <CrystalBallCountdown />
      </div>

      <div
        className="
          max-w-7xl
          mx-auto
          mb-6
          rounded-3xl
          border
          border-red-400/20
          bg-red-500/10
          p-6
          text-center
      ">
        <p className="text-red-300 text-sm font-semibold">
          IMPORTANTE: Turquía, Uzbekistán y Jordania aún no han confirmado
          sus listas definitivas y por esa razón aún no encontrarás sus jugadores.
          Dichos jugadores serán elegibles una vez que estas seleccionen presenten sus
          listas
        </p>

      </div>

      <div className="px-4 sm:px-6 lg:px-8 pb-16">
        <CrystalBallSection
          questions={questions}
          answers={answers}
          onQuestionClick={handleQuestionClick}
        />
      </div>

      <CrystalBallModal
        open={
          showQuestionModal &&
          !isLocked
        }
        question={selectedQuestion}
        teams={teams}
        players={players}
        onSave={handleSaveAnswer}
        onClose={() => {
          setShowQuestionModal(false);
          setSelectedQuestion(null);
        }}
      />

      <ProRequiredModal
        open={showProModal}
        onClose={() =>
          setShowProModal(false)
        }
      />

    </div>
  );
}