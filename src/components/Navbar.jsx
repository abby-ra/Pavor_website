import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <div className="logo">
          <img src="/assets/logo.svg" alt="Sri Ganapathy Pavers" />
        </div>
        <nav className="main-nav">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/contact" className="enquire">ENQUIRE NOW</Link>
        </nav>
      </div>
    </header>
  );
}
