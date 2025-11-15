import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    setMsg("");
    try {
      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");
      setMsg("✅ Registration successful! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMsg(`❌ ${err.message}`);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2 className="register-title">Welcome to <span>Hackathon 2026</span></h2>
        <p className="register-subtitle">
          Create your account to start building your dream project 🚀
        </p>

        <div className="form-group">
          <input
            type="text"
            placeholder="Full Name"
            className="form-control register-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email Address"
            className="form-control register-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            className="form-control register-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-glow-register" onClick={register}>
          <span className="rocket">🚀</span> Register
        </button>

        {msg && <div className="alert alert-info mt-3">{msg}</div>}
      </div>

      <div className="bg-circles"></div>

      <footer className="register-footer">
        © 2026 Hackathon | Built with 💡 innovation and 💻 passion
      </footer>
    </div>
  );
}
