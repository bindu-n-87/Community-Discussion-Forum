import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Discussion from "./pages/Discussion";
import CreateDiscussion from "./pages/CreateDiscussion";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-discussion"
          element={
            <ProtectedRoute>
              <CreateDiscussion />
            </ProtectedRoute>
          }
        />

        <Route
          path="/discussion/:id"
          element={
            <ProtectedRoute>
              <Discussion />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;