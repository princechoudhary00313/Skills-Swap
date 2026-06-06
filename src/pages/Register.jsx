import { useState } from "react";
import axios from "axios";
import "../App.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      alert("Registered Successfully ✅");
      window.location.href = "/login";
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed ❌");
    }
  };

  return (
    <>
      <div className="bg"></div>

      <div className="auth-container">
        <div className="auth-card">

          <h1 className="brand">SkillSwap 🚀</h1>
          <p className="subtitle">Create your account</p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Full Name"
              required
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              required
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="password-field">
              <input
                type={show ? "text" : "password"}
                placeholder="Password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
              <span onClick={() => setShow(!show)}>
                {show ? "🙈" : "👁️"}
              </span>
            </div>

            <button type="submit">Create Account</button>

          </form>

          <p className="switch">
            Already have an account? <a href="/login">Login</a>
          </p>

        </div>
      </div>
    </>
  );
};

export default Register;