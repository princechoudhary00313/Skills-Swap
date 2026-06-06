import { useEffect, useState } from "react";

export default function Match() {

  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem("profile")) || {
      teach: [],
      learn: []
    };

    // 🔥 FULL DUMMY USERS (TECH + NON-TECH)
    const users = [
      { name: "Rahul", teach: ["Java"], learn: ["React"] },
      { name: "Ankit", teach: ["Python"], learn: ["Java"] },
      { name: "Priya", teach: ["UI/UX"], learn: ["Python"] },
      { name: "Sneha", teach: ["React"], learn: ["Blockchain"] },
      { name: "Arjun", teach: ["Blockchain"], learn: ["Java"] },

      { name: "Karan", teach: ["Machine Learning"], learn: ["React"] },
      { name: "Neha", teach: ["Cloud Computing"], learn: ["Python"] },
      { name: "Amit", teach: ["Cybersecurity"], learn: ["Java"] },
      { name: "Riya", teach: ["DevOps"], learn: ["Cloud Computing"] },
      { name: "Vikram", teach: ["Data Science"], learn: ["Machine Learning"] },

      { name: "Simran", teach: ["Smart Contracts"], learn: ["Blockchain"] },
      { name: "Kabir", teach: ["Blockchain"], learn: ["Smart Contracts"] },

      { name: "Pooja", teach: ["UI/UX"], learn: ["React"] },
      { name: "Aditya", teach: ["React"], learn: ["UI/UX"] },

      { name: "Mehul", teach: ["Python"], learn: ["Data Science"] },
      { name: "Isha", teach: ["Data Science"], learn: ["Python"] },

      { name: "Rohit", teach: ["Java"], learn: ["DevOps"] },
      { name: "Tanya", teach: ["DevOps"], learn: ["Java"] },

      { name: "Siddharth", teach: ["Cloud Computing"], learn: ["Cybersecurity"] },
      { name: "Nikita", teach: ["Cybersecurity"], learn: ["Cloud Computing"] },

      // NON-TECH
      { name: "Ayesha", teach: ["Public Speaking"], learn: ["Marketing"] },
      { name: "Manish", teach: ["Marketing"], learn: ["Public Speaking"] },

      { name: "Ravi", teach: ["Finance"], learn: ["Excel"] },
      { name: "Divya", teach: ["Excel"], learn: ["Finance"] },

      { name: "Sonal", teach: ["Graphic Design"], learn: ["UI/UX"] },
      { name: "Harsh", teach: ["UI/UX"], learn: ["Graphic Design"] }
    ];

    let foundMatches = [];

    users.forEach(user => {

      // I want what user teaches
      const canLearn = user.teach.some(skill =>
        profile.learn.some(
          s => s.toLowerCase().trim() === skill.toLowerCase().trim()
        )
      );

      // User wants what I teach
      const canTeach = user.learn.some(skill =>
        profile.teach.some(
          s => s.toLowerCase().trim() === skill.toLowerCase().trim()
        )
      );

      // REAL SKILL SWAP MATCH
      if (canLearn && canTeach) {
        foundMatches.push(user);
      }

    });

    setMatches(foundMatches);

  }, []);

  // 🔁 SEND REQUEST
  const sendRequest = (user) => {
    let requests = JSON.parse(localStorage.getItem("requests")) || [];

    const newRequest = {
      from: "You",
      to: user.name,
      status: "pending"
    };

    requests.push(newRequest);

    localStorage.setItem("requests", JSON.stringify(requests));

    alert("Swap request sent 🔁");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        padding: "30px"
      }}
    >
      <h1>Skill Matches 🔥</h1>

      {matches.length === 0 ? (
        <p>No mutual matches found ❌</p>
      ) : (
        matches.map((user, index) => (
          <div key={index} style={cardStyle}>
            <h3>{user.name}</h3>
            <p>Teaches: {user.teach.join(", ")}</p>
            <p>Wants: {user.learn.join(", ")}</p>

            <button
              onClick={() => sendRequest(user)}
              style={btnStyle}
            >
              Request Swap 🔁
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const cardStyle = {
  marginTop: "20px",
  padding: "20px",
  borderRadius: "12px",
  background: "rgba(30,41,59,0.6)"
};

const btnStyle = {
  marginTop: "10px",
  padding: "10px",
  background: "#3b82f6",
  border: "none",
  borderRadius: "8px",
  color: "white",
  cursor: "pointer"
};