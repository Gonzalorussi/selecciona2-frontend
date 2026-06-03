import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Pickem from "./pages/Pickem";
import CrystalBall from "./pages/CrystalBall";
import NotFound from "./pages/NotFound";
import AdminRoute from "./routes/AdminRoute";
import Admin from "./pages/Admin";
import Leaderboard from "./pages/Leaderboard";
import Leagues from "./pages/Leagues";
import LeagueDetail from "./pages/LeagueDetail";
import Layout from "../src/components/layout/Layout";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailure from "./pages/PaymentFailure";
import PaymentPending from "./pages/PaymentPending";
import Profile from "./pages/Profile";
import Groups from "./components/Admin/Groups/Groups"
import Rules from "./pages/Rules";

import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pickem"
          element={
            <ProtectedRoute>
              <Pickem />
            </ProtectedRoute>
          }
        />

        <Route
          path="/crystal-ball"
          element={
            <ProtectedRoute>
              <CrystalBall />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ligas"
          element={
            <ProtectedRoute>
              <Leagues />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ligas/:leagueId"
          element={
            <ProtectedRoute>
              <LeagueDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

        <Route
          path="/leaderboard"
          element={<Leaderboard />}
        />

        <Route
          path="/groups"
          element={<Groups />}
        />

        <Route
          path="/rules"
          element={<Rules />}
        />

        <Route
          path="/payment/success"
          element={<PaymentSuccess />}
        />
        <Route
          path="/payment/pending"
          element={<PaymentPending />}
        />
        <Route
          path="/payment/failure"
          element={<PaymentFailure />}
        />
        <Route
          path="/profile/:uid"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Layout>
  );
}