import React from "react";
import { Link } from "react-router-dom";
import "./Nav.css";

function Navbar() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const userName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Expiry Alert</Link>
      </div>

      <div className="navbar-links">
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="auth-links">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="login-btns">
                Login
              </Link>

              <Link to="/signup" className="signup-btns">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span style={{ marginRight: "15px" }}>
                Hi, {userName}
              </span>

              <button
                onClick={handleLogout}
                className="signup-btns"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;