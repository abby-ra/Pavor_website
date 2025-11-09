import React from 'react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div>© {new Date().getFullYear()} Sri Ganapathy Pavers</div>
        <div className="footer-links">
          <a href="#profile">Profile</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}
