import { useState, useEffect } from "react";

export default function Profile() {

  const [teach, setTeach] = useState("");
  const [learn, setLearn] = useState("");
  const [profile, setProfile] = useState({
    teach: [],
    learn: []
  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("profile"));

    if (stored) {
      setProfile(stored);
    }
  }, []);

  const handleAddTeach = () => {
    if (!teach) return;

    const updated = {
      ...profile,
      teach: [...profile.teach, teach]
    };

    setProfile(updated);
    localStorage.setItem("profile", JSON.stringify(updated));
    setTeach("");
  };

  const handleAddLearn = () => {
    if (!learn) return;

    const updated = {
      ...profile,
      learn: [...profile.learn, learn]
    };

    setProfile(updated);
    localStorage.setItem("profile", JSON.stringify(updated));
    setLearn("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#020617",
      color: "white",
      padding: "30px"
    }}>

      <h1>My Skills</h1>

      {/* TEACH */}
      <div style={boxStyle}>
        <h3>Skills I Teach</h3>

        <input
          value={teach}
          onChange={(e) => setTeach(e.target.value)}
          placeholder="Enter skill"
        />

        <button onClick={handleAddTeach}>Add</button>

        {profile.teach.map((s, i) => (
          <p key={i}>• {s}</p>
        ))}
      </div>

      {/* LEARN */}
      <div style={boxStyle}>
        <h3>Skills I Want to Learn</h3>

        <input
          value={learn}
          onChange={(e) => setLearn(e.target.value)}
          placeholder="Enter skill"
        />

        <button onClick={handleAddLearn}>Add</button>

        {profile.learn.map((s, i) => (
          <p key={i}>• {s}</p>
        ))}
      </div>

    </div>
  );
}

const boxStyle = {
  marginTop: "20px",
  padding: "20px",
  background: "rgba(30,41,59,0.6)",
  borderRadius: "12px"
};