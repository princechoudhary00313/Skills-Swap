import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

export default function CourseDetail() {

  const { name } = useParams();
  const [tokens, setTokens] = useState(0);
  const [isEnrolled, setIsEnrolled] = useState(false);

  // 🔥 COURSE CONTENT DATA
  const courseData = {
    "react-development": {
      title: "React Development",
      content: [
        "Introduction to React",
        "Components & Props",
        "State & Hooks",
        "Routing",
        "Project Build"
      ]
    },
    "python-programming": {
      title: "Python Programming",
      content: [
        "Basics of Python",
        "Loops & Functions",
        "OOP Concepts",
        "File Handling",
        "Mini Project"
      ]
    },
    "blockchain-development": {
      title: "Blockchain",
      content: [
        "Intro to Blockchain",
        "Smart Contracts",
        "Web3 Basics",
        "Ethereum",
        "DApps"
      ]
    }
  };

  const course = courseData[name] || {
    title: name.replace(/-/g, " "),
    content: ["Content coming soon..."]
  };

  useEffect(() => {
    const storedTokens = localStorage.getItem("tokens");
    if (storedTokens) setTokens(parseInt(storedTokens));

    const enrolled = JSON.parse(localStorage.getItem("enrolled")) || [];
    if (enrolled.includes(name)) setIsEnrolled(true);
  }, [name]);

  const handleEnroll = () => {
    const cost = 200;

    if (isEnrolled) return;

    if (tokens < cost) {
      alert("Not enough tokens ❌");
      return;
    }

    let enrolled = JSON.parse(localStorage.getItem("enrolled")) || [];
    enrolled.push(name);

    const newTokens = tokens - cost;

    localStorage.setItem("tokens", newTokens);
    localStorage.setItem("enrolled", JSON.stringify(enrolled));

    setTokens(newTokens);
    setIsEnrolled(true);

    alert("Enrolled successfully 🎉");
  };

  return (
    <div style={container}>

      <h1>{course.title}</h1>

      <h3 style={{ color: "#4ade80" }}>
        Tokens: {tokens} 💰
      </h3>

      {/* COURSE CONTENT */}
      <div style={box}>
        <h2>Course Content</h2>

        {course.content.map((item, i) => (
          <p key={i}>• {item}</p>
        ))}
      </div>

      <button
        onClick={handleEnroll}
        disabled={isEnrolled}
        style={{
          ...btn,
          background: isEnrolled ? "gray" : "#3b82f6"
        }}
      >
        {isEnrolled ? "Already Enrolled" : "Enroll (200 Tokens)"}
      </button>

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
  marginTop: "20px",
  padding: "20px",
  borderRadius: "12px",
  background: "rgba(30,41,59,0.6)"
};

const btn = {
  marginTop: "20px",
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  color: "white",
  cursor: "pointer"
};