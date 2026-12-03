import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function onMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <div className="header">
      <div className="logo-warper">
        <Link to="/home">
          <img src="/images/logo_header.png" alt="logo"></img>
        </Link>
      </div>

      <div className={`navigation ${menuOpen ? "active" : ""}`}>
        <Link className="nav-link" to="/home">
          Home
        </Link>
        <Link className="nav-link" to="/shop">
          Shop
        </Link>
        <Link className="nav-link" to="/about">
          About
        </Link>
        <Link className="nav-link" to="/contact">
          Contact
        </Link>

        <div className="mobile-nav-icons">
          <Link to="/cart" aria-label="Cart">
            <img
              className="nav-icon"
              src="/images/shopping-cart.png"
              alt="Cart"
            />
          </Link>
          <Link to="/login" aria-label="Login">
            <img className="nav-icon" src="/images/user.png" alt="Login" />
          </Link>
        </div>
      </div>

      <div className="search-container">
        <input type="text" placeholder="Search..." className="search"></input>
      </div>

      <div className="nav-icons">
        <Link to="/cart" aria-label="Cart">
          <img
            className="nav-icon"
            src="/images/shopping-cart.png"
            alt="Cart"
          />
        </Link>
        <Link to="/login" aria-label="Login">
          <img className="nav-icon" src="/images/user.png" alt="Login" />
        </Link>
      </div>

      <button
        type="button"
        className="menu-toggle"
        onClick={onMenu}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </div>
  );
}

export default Header;
