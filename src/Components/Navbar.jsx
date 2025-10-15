import React from "react";
import { NavLink } from "react-router-dom"; 
import "../Pages/Navbar.css";

function Navbar({ balance }) {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">Trading Pro</div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li><NavLink to="/" end className="nav-link">Home</NavLink></li>
        <li><NavLink to="/markets" className="nav-link">Markets</NavLink></li>
        <li><NavLink to="/portfolio" className="nav-link">Portfolio</NavLink></li>
        <li><NavLink to="/dashboard" className="nav-link">Dashboard</NavLink></li>
        <li><NavLink to="/services" className="nav-link">Services</NavLink></li>
        <li><NavLink to="/about" className="nav-link">About</NavLink></li>
        <li><NavLink to="/contact" className="nav-link">Contact</NavLink></li>
        <li><NavLink to="/help" className="nav-link">Help</NavLink></li>
      </ul>

      {/* Right Section */}
      <div className="nav-right">
        {/* Balance */}
        <span className="balance">Balance: ${balance.toFixed(2)}</span>

        {/* Notifications */}
        <div className="icon-dropdown">
          <button className="icon-btn">🔔</button>
          <ul className="dropdown-content">
            <li>New trade executed</li>
            <li>Price alert: BTC up 5%</li>
            <li>Portfolio update available</li>
          </ul>
        </div>

        {/* Messages */}
        <div className="icon-dropdown">
          <button className="icon-btn">💬</button>
          <ul className="dropdown-content">
            <li>Message from Support</li>
            <li>New feature update</li>
          </ul>
        </div>

        {/* Language Selector */}
        <select className="lang-select">
          <option>EN</option>
          <option>FR</option>
          <option>ES</option>
          <option>DE</option>
        </select>

        {/* Profile Dropdown */}
        <div className="profile-dropdown">
          <button className="profile-btn">Profile ▼</button>
          <ul className="dropdown-content">
            <li><NavLink to="/settings">Settings</NavLink></li>
            <li><NavLink to="/history">Trade History</NavLink></li>
            <li><NavLink to="/logout">Logout</NavLink></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
