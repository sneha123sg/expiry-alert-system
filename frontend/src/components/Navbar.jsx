import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Nav.css";

function Navbar() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  // const userName = localStorage.getItem("userName");
  // const user = JSON.parse(localStorage.getItem("user"));
  // const userName = user?.name;

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const navigate = useNavigate();
  const [isLogIn, setIsLogIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const updateNavbar = () => {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user"));

      if (token && user) {
        setIsLogIn(true);
        setUserName(user.name);
      } else {
        setIsLogIn(false);
        setUserName("");
      }
    };

    updateNavbar();

    window.addEventListener("userUpdated", updateNavbar);

    return () => {
      window.removeEventListener("userUpdated", updateNavbar);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");

    setIsLogIn(false);
    setUserName("");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Expiry Alert</Link>
      </div>

      <div className="navbar-links">
        <div
          className="nav-links"
          style={{ display: "flex", alignItems: "center" }}
        >
          {!isLogIn ? (
            <>
              <Link to="/">Home</Link>
              <Link to="/features">Features</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard">Dashboard</Link>
              {/* <button className="btn">Welcome, {userName}</button> */}
              <Link to="/Settings">Welcome, {userName}</Link>
              <button onClick={logout} className="signup-btns">
                Logout
              </button>
            </>
          )}
        </div>

        <div className="auth-links">
          {!isLogIn && (
            <>
              <Link to="/login" className="login-btns">
                Login
              </Link>

              <Link to="/signup" className="signup-btns">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>

      <style>{`
        .btn{
          border: none;
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
