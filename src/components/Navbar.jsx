import { Link, useNavigate } from "react-router-dom";
import { auth } from "../auth";
import "./Navbar.css";

const Navbar = ({ setIsAuth }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.logout();
    setIsAuth(false); // 🔥 update state so Navbar disappears
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">GreenDrive</h2>
      <div className="nav-links">
        <Link to="/collection">Collection</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
