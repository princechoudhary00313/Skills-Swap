export default function Mentorship() {

  const mentors = [
    { name: "Amit", skill: "React", price: "200 tokens" },
    { name: "Neha", skill: "Python", price: "150 tokens" },
    { name: "Rahul", skill: "Blockchain", price: "300 tokens" }
  ];

  return (
    <div style={container}>
      <h1>Mentorship 🎓</h1>

      {mentors.map((m, i) => (
        <div key={i} style={card}>
          <h3>{m.name}</h3>
          <p>Expert in {m.skill}</p>
          <p>Session Cost: {m.price}</p>
          <button style={btn}>Book Session</button>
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
  background: "rgba(30,41,59,0.6)",
  borderRadius: "12px"
};

const btn = {
  marginTop: "10px",
  padding: "10px",
  background: "#3b82f6",
  border: "none",
  color: "white",
  borderRadius: "8px"
};