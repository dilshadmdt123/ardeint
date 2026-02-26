import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/images/arde_logo.png";

const Navbar = () => {
  return (
    <header className="header">
      <div className="container nav-wrap">
        <div className="logo">
          <img src={logo} alt="" height="100" width="161" />
        </div>
        <nav>
          <ul>
          <li><Link to="/About"style={{ textDecoration: "none", color: "inherit" }}>About Us</Link></li>
            <li>Service</li>
            <li>Work</li>
            <li>Articles</li>
            <li>Contact</li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;