import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={nav}>

      {/* LOGO */}
      <h2 style={logo} onClick={() => navigate("/")}>
        SkillSwap
      </h2>

      {/* LINKS */}
      <div style={links}>

        <span style={link} onClick={() => navigate("/")}>
          Home
        </span>

        {!user && (
          <>
            <span style={link} onClick={() => navigate("/login")}>
              Login
            </span>

            <span style={link} onClick={() => navigate("/register")}>
              Register
            </span>
          </>
        )}

        {user && (
          <>
            <span style={link} onClick={() => navigate("/dashboard")}>
              Dashboard
            </span>

            <span style={link} onClick={() => navigate("/profile")}>
              Profile
            </span>

            <span style={link} onClick={() => navigate("/settings")}>
              ⚙️
            </span>

            <span style={logout} onClick={handleLogout}>
              Logout
            </span>
          </>
        )}

      </div>

    </div>
  );
}

/* STYLES */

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
  borderBottom: "1px solid rgba(255,255,255,0.1)",
  color: "white",
  zIndex: 1000
};

const logo = {
  cursor: "pointer",
  background: "linear-gradient(90deg,#3b82f6,#9333ea)",
  WebkitBackgroundClip: "text",
  color: "transparent",
  fontWeight: "bold"
};

const links = {
  display: "flex",
  gap: "25px",
  alignItems: "center",
  marginRight: "20px"
};

const link = {
  cursor: "pointer",
  transition: "0.3s"
};

const logout = {
  cursor: "pointer",
  color: "#f87171",
  fontWeight: "bold"
};