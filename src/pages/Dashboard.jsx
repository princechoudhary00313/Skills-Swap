import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const navigate = useNavigate();

  const [tokens, setTokens] = useState(0);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {

    // Tokens
    let storedTokens = localStorage.getItem("tokens");

    if (!storedTokens) {
      localStorage.setItem("tokens", 1000);
      setTokens(1000);
    } else {
      setTokens(parseInt(storedTokens));
    }

    // Courses
    const courses = JSON.parse(localStorage.getItem("enrolled")) || [];
    setEnrolledCourses(courses);

    // Requests
    const storedRequests = JSON.parse(localStorage.getItem("requests")) || [];
    setRequests(storedRequests);

  }, []);

  const acceptRequest = (index) => {
    let updated = [...requests];
    updated[index].status = "accepted";

    let tokens = parseInt(localStorage.getItem("tokens")) || 0;
    tokens += 100;

    localStorage.setItem("tokens", tokens);
    localStorage.setItem("requests", JSON.stringify(updated));

    setRequests(updated);
    setTokens(tokens);
  };

  const rejectRequest = (index) => {
    let updated = [...requests];
    updated[index].status = "rejected";

    localStorage.setItem("requests", JSON.stringify(updated));
    setRequests(updated);
  };

  return (
    <div style={container}>

      {/* PROFILE */}
      <div style={box}>
        <h2>Welcome to SkillSwap 🚀</h2>
        <h3 style={{ color: "#4ade80" }}>Tokens: {tokens} 💰</h3>
      </div>

      {/* ENROLLED COURSES */}
      <div style={box}>
        <h3>Your Enrolled Courses</h3>

        {enrolledCourses.length === 0 ? (
          <p>No courses enrolled ❌</p>
        ) : (
          enrolledCourses.map((c, i) => (
            <p key={i}>• {c.replace(/-/g, " ")}</p>
          ))
        )}
      </div>

      {/* SWAP REQUESTS */}
      <div style={box}>
        <h3>Swap Requests</h3>

        {requests.length === 0 ? (
          <p>No requests ❌</p>
        ) : (
          requests.map((req, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              <p>{req.from} → {req.to} ({req.status})</p>

              {req.status === "pending" && (
                <>
                  <button onClick={() => acceptRequest(index)}>Accept</button>
                  <button onClick={() => rejectRequest(index)}>Reject</button>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* MAIN GRID */}
      <div style={grid}>

        <div style={card} onClick={() => navigate("/profile")}>
          <h3>Profile</h3>
          <p>Manage your skills</p>
        </div>

        <div style={card} onClick={() => navigate("/courses")}>
          <h3>Courses</h3>
          <p>Explore courses</p>
        </div>

        <div style={card} onClick={() => navigate("/match")}>
          <h3>Skill Swap</h3>
          <p>Find matches</p>
        </div>

        <div style={card} onClick={() => navigate("/mentorship")}>
          <h3>Mentorship</h3>
          <p>Book sessions</p>
        </div>

        <div style={card} onClick={() => navigate("/competitions")}>
          <h3>Competitions</h3>
          <p>Explore events</p>
        </div>

        <div style={card} onClick={() => navigate("/tuition")}>
          <h3>Tuition</h3>
          <p>Find tutors</p>
        </div>

      </div>

    </div>
  );
}

const container = {
  minHeight: "100vh",
  background: "#020617",
  color: "white",
  padding: "30px"
};

const box = {
  padding: "20px",
  marginBottom: "20px",
  borderRadius: "12px",
  background: "rgba(30,41,59,0.6)"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px"
};

const card = {
  padding: "20px",
  borderRadius: "12px",
  background: "rgba(30,41,59,0.6)",
  boxShadow: "0 0 15px rgba(59,130,246,0.3)",
  cursor: "pointer",
  transition: "0.3s"
};