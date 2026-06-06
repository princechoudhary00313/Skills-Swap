export default function Competitions() {

  const competitions = [
    {
      title: "Hackathon 2026",
      description: "Build innovative Web3 or AI solutions",
      prize: "₹1,00,000",
      deadline: "30 April 2026"
    },
    {
      title: "AI Challenge",
      description: "Solve real-world ML problems",
      prize: "₹50,000",
      deadline: "15 May 2026"
    },
    {
      title: "Blockchain Buildathon",
      description: "Create smart contracts & DApps",
      prize: "₹75,000",
      deadline: "10 May 2026"
    },
    {
      title: "UI/UX Design Battle",
      description: "Design futuristic app interfaces",
      prize: "₹25,000",
      deadline: "5 May 2026"
    },
    {
      title: "Coding Contest",
      description: "Test your DSA and problem-solving skills",
      prize: "₹20,000",
      deadline: "20 April 2026"
    }
  ];

  return (
    <div style={container}>
      <h1>Competitions 🏆</h1>
      <p style={{ opacity: 0.7 }}>
        Explore and participate in exciting competitions 🚀
      </p>

      {competitions.map((comp, index) => (
        <div key={index} style={card}>
          <h2>{comp.title}</h2>
          <p>{comp.description}</p>

          <p><strong>Prize:</strong> {comp.prize}</p>
          <p><strong>Deadline:</strong> {comp.deadline}</p>

          <button style={btn}>Register Now</button>
        </div>
      ))}
    </div>
  );
}

const container = {
  minHeight: "100vh",
  background: "#020617",
  color: "white",
  padding: "30px"
};

const card = {
  marginTop: "20px",
  padding: "20px",
  borderRadius: "12px",
  background: "rgba(30,41,59,0.6)",
  boxShadow: "0 0 15px rgba(59,130,246,0.3)"
};

const btn = {
  marginTop: "10px",
  padding: "10px 15px",
  background: "#3b82f6",
  border: "none",
  borderRadius: "8px",
  color: "white",
  cursor: "pointer"
};