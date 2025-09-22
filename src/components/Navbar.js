import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../App.css";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);  // update immediately
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <NavLink to="/normal-news" className={({ isActive }) => isActive ? "active" : ""}>
          NewsAggregator
        </NavLink>
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/normal-news" className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/search-news" className={({ isActive }) => isActive ? "active" : ""}>
            Search News
          </NavLink>
        </li>
        {!isLoggedIn ? (
          <>
            <li><NavLink to="/signup" className={({ isActive }) => isActive ? "active" : ""}>Signup</NavLink></li>
            <li><NavLink to="/login" className={({ isActive }) => isActive ? "active" : ""}>Login</NavLink></li>
          </>
        ) : (
          <li><button className="logout-button" onClick={handleLogout}>Logout</button></li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
