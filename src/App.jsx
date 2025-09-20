import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Collection from "./Pages/Collection";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import { auth } from "./auth";

const PrivateRoute = ({ children, isAuth }) => {
  return isAuth ? children : <Navigate to="/login" />;
};

function App() {
  const [isAuth, setIsAuth] = useState(auth.checkAuth());

  // Sync auth state when localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuth(auth.checkAuth());
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      {isAuth && <Navbar setIsAuth={setIsAuth} />}
      <Routes>
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login setIsAuth={setIsAuth} />} />

        <Route path="/" element={<PrivateRoute isAuth={isAuth}><Home /></PrivateRoute>} />
        <Route path="/Collection" element={<PrivateRoute isAuth={isAuth}><Collection /></PrivateRoute>} />
        <Route path="/Contact" element={<PrivateRoute isAuth={isAuth}><Contact /></PrivateRoute>} />
        <Route path="/About" element={<PrivateRoute isAuth={isAuth}><About /></PrivateRoute>} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/Register" />} />
      </Routes>
    </Router>
  );
}

export default App;
