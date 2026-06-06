export default function Tuition() {

  const tutors = [
    { name: "Karan", subject: "Java", type: "Live + Recorded" },
    { name: "Simran", subject: "UI/UX", type: "Recorded Course" },
    { name: "Arjun", subject: "Blockchain", type: "Live Classes" }
  ];

  return (
    <div style={container}>
      <h1>Tuition 🧑‍🏫</h1>

      {tutors.map((t, i) => (
        <div key={i} style={card}>
          <h3>{t.name}</h3>
          <p>Subject: {t.subject}</p>
          <p>Type: {t.type}</p>
          <button style={btn}>View Course</button>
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