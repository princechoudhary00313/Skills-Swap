import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Courses() {

  const [category, setCategory] = useState("tech");
  const navigate = useNavigate();

  const techCourses = [
    "React Development",
    "Next.js Advanced",
    "Node.js Backend",
    "Python Programming",
    "Machine Learning",
    "Artificial Intelligence",
    "Blockchain Development",
    "Smart Contracts Solidity",
    "Cybersecurity Fundamentals",
    "Cloud Computing AWS",
    "DevOps CI CD",
    "Data Structures Algorithms",
    "Java Full Stack",
    "Android Development",
    "Web3 Development",
    "System Design Basics"
  ];

  const nonTechCourses = [
    "Public Speaking",
    "Communication Skills",
    "Digital Marketing",
    "Content Writing",
    "Finance Investing",
    "Entrepreneurship",
    "Startup Building",
    "Sales Negotiation",
    "Personal Branding",
    "Time Management",
    "Leadership Skills",
    "Psychology Basics",
    "Freelancing Guide",
    "Career Development",
    "Interview Preparation",
    "Product Management"
  ];

  const courses = category === "tech" ? techCourses : nonTechCourses;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#020617",
      color: "white",
      padding: "30px"
    }}>

      <h1 style={{ marginBottom: "20px" }}>Courses 📚</h1>

      {/* CATEGORY BUTTONS */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setCategory("tech")} style={btnStyle}>
          Tech
        </button>

        <button onClick={() => setCategory("nontech")} style={btnStyle}>
          Non-Tech
        </button>
      </div>

      {/* COURSE GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px"
      }}>
        {courses.map((course, index) => (
          <div
            key={index}
            style={cardStyle}
            onClick={() =>
              navigate(`/courses/${course.toLowerCase().replace(/\s/g, "-")}`)
            }
          >
            <h3>{course}</h3>
            <p style={{ fontSize: "14px", opacity: 0.8 }}>
              Click to explore
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

const btnStyle = {
  marginRight: "10px",
  padding: "10px 15px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
  color: "white"
};

const cardStyle = {
  padding: "20px",
  borderRadius: "12px",
  background: "rgba(30,41,59,0.6)",
  boxShadow: "0 0 15px rgba(59,130,246,0.3)",
  cursor: "pointer",
  transition: "0.3s"
};