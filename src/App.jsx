import { Routes, Route } from "react-router-dom";

/* PAGES */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Courses from "./pages/Courses";
import Match from "./pages/Match";
import Competitions from "./pages/Competitions";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/profile" element={<Profile />} />

      <Route path="/courses" element={<Courses />} />

      <Route path="/match" element={<Match />} />

      <Route path="/competitions" element={<Competitions />} />

      <Route path="/settings" element={<Settings />} />

    </Routes>
  );
}

export default App;