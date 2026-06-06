import { useState } from "react";
import axios from "axios";
import "../App.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      alert("Login Successful ✅");
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed ❌");
    }
  };

  return (
    <>
      <div className="bg"></div>

      <div className="auth-container">
        <div className="auth-card">

          <h1 className="brand">SkillSwap 🚀</h1>
          <p className="subtitle">Welcome back 👋</p>

          <form onSubmit={handleSubmit}>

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

            <button type="submit">Login</button>

          </form>

          <p className="switch">
            Don’t have an account? <a href="/register">Register</a>
          </p>

        </div>
      </div>
    </>
  );
};

export default Login;