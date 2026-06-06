import { motion } from "framer-motion";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center"
      }}
    >

      {/* 🌌 Floating Glow Background Elements */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: `hsl(${Math.random() * 360}, 100%, 70%)`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            filter: "blur(8px)",
            opacity: 0.7,
            animation: `float ${5 + Math.random() * 5}s infinite alternate`
          }}
        />
      ))}

      {/* 🎯 Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: "60px",
          background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "20px"
        }}
      >
        SkillSwap
      </motion.h1>

      {/* ✨ Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          fontSize: "18px",
          marginBottom: "30px",
          color: "#cbd5f5"
        }}
      >
        Exchange skills. Learn from anyone. Grow together.
      </motion.p>

      {/* 🚀 Start Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => (window.location.href = "/register")}
        style={{
          padding: "14px 30px",
          borderRadius: "30px",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
          background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
          color: "white",
          boxShadow: "0 0 25px rgba(139,92,246,0.8)"
        }}
      >
        Start Swapping
      </motion.button>

      {/* 🎨 Floating Animation */}
      <style>
        {`
          @keyframes float {
            from {
              transform: translateY(0px);
            }
            to {
              transform: translateY(-20px);
            }
          }
        `}
      </style>

    </div>
  );
}