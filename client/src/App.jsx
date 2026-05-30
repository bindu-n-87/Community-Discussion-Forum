import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Discussion from "./pages/Discussion";
import CreateDiscussion from "./pages/CreateDiscussion";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route
        path="/create-discussion"
        element={<CreateDiscussion />}
      />

      <Route
        path="/discussion/:id"
        element={<Discussion />}
      />
    </Routes>
  );
}

export default App;