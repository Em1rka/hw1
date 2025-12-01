import React from 'react'
import './header.css'

function Header() {
  return (
    <header className="header">
      <div className="header_logo">React Guru</div>

      <nav className="header_nav">
        <a href="#home" className="header_link">Home</a>
        <a href="#courses" className="header_link">Courses</a>
        <a href="#about" className="header_link">About</a>
      </nav>

      <button className="header_button">Sign in</button>
    </header>
  )
}

export default Header
