import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  return (
    <div style={nav}>

      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        SkillSwap
      </h2>

      <div style={links}>
        <span onClick={() => navigate("/")}>Home</span>
        <span onClick={() => navigate("/login")}>Login</span>
        <span onClick={() => navigate("/register")}>Register</span>
        <span onClick={() => navigate("/settings")}>⚙️</span>
      </div>

    </div>
  );
}

const nav = {
  position: "fixed",
  top: 0,
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 40px",
  background: "rgba(2,6,23,0.8)",
  backdropFilter: "blur(10px)",
  color: "white",
  zIndex: 100
};

const links = {
  display: "flex",
  gap: "20px",
  cursor: "pointer"
};