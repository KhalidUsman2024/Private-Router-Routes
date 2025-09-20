import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";  // 👈 add Link
import { auth } from "../auth";
import "./Register.css";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    auth.register(email, password);
    alert("Registered successfully! Please login.");
    navigate("/login");
  };

  return (
    <form className="form-container" onSubmit={handleRegister}>
      <h2>Register</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">Register</button>

      {/* 👇 Add link to login */}
      <p style={{ marginTop: "10px", textAlign: "center" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
};

export default Register;
