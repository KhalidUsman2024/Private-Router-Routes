import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";  // 👈 add Link
import { auth } from "../auth";
import "./Login.css";

const Login = ({ setIsAuth }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (auth.login(email, password)) {
      setIsAuth(true);
      navigate("/");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <form className="form-container" onSubmit={handleLogin}>
      <h2>Login</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">Login</button>

      {/* 👇 Add link to register */}
      <p style={{ marginTop: "10px", textAlign: "center" }}>
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
    </form>
  );
};

export default Login;
