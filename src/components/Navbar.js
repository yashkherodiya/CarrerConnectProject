import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import './Navbar.css';

function Navbar({ onAuthRequired }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleProtectedLinkClick = (path, e) => {
    if (!user) {
      e.preventDefault();
      // Store the intended path to redirect after login
      sessionStorage.setItem('intendedPath', path);
      onAuthRequired();
    } else {
      navigate(path);
    }
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleHomeClick = () => {
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-left">
            <h1 className="logo" onClick={handleHomeClick} style={{cursor: 'pointer'}}>CareerConnect</h1>
            <span className="tag">
              {location.pathname === "/" && "Home"}
              {location.pathname === "/internships" && "Internships"}
              {location.pathname === "/placements" && "Placements"}
              {location.pathname === "/about" && "About"}
              {location.pathname === "/contact" && "Contact"}
            </span>
          </div>

          <div className={`nav-links ${isMenuOpen ? "mobile-open" : ""}`}>
            <Link
              to="/"
              className={location.pathname === "/" ? "active" : ""}
              onClick={handleHomeClick}
            >
              Home
            </Link>
            
            <a
              href="/internships"
              className={location.pathname === "/internships" ? "active" : ""}
              onClick={(e) => handleProtectedLinkClick('/internships', e)}
            >
              Internships
            </a>
            
            <a
              href="/placements"
              className={location.pathname === "/placements" ? "active" : ""}
              onClick={(e) => handleProtectedLinkClick('/placements', e)}
            >
              Placements
            </a>
            
            <a
              href="/about"
              className={location.pathname === "/about" ? "active" : ""}
              onClick={(e) => handleProtectedLinkClick('/about', e)}
            >
              About
            </a>
            
            <a
              href="/contact"
              className={location.pathname === "/contact" ? "active" : ""}
              onClick={(e) => handleProtectedLinkClick('/contact', e)}
            >
              Contact
            </a>
          </div>

          <div className="nav-buttons">
            {user ? (
              <div className="user-menu">
                <span className="user-greeting">Hello, {user.name}</span>
                <button className="btn-outline" onClick={handleLogout}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            ) : (
              <>
                <button className="btn-outline" onClick={onAuthRequired}>
                  <i className="fas fa-sign-in-alt"></i> Login
                </button>
                <button className="btn-primary" onClick={onAuthRequired}>
                  <i className="fas fa-user-plus"></i> Sign Up
                </button>
              </>
            )}
            <button className="menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <i className={`fas ${isMenuOpen ? "fa-times" : "fa-bars"}`}></i>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;