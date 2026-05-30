import { useState } from "react"
import { NavLink } from "react-router-dom"
import "../styles/Navbar.css"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <div className="navbar">
      <h2 className="logo">Satou's World✨</h2>

      <button className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`links ${isOpen ? "open" : ""}`}>
        <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/competences" onClick={closeMenu}>Skills</NavLink>
        <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/projects" onClick={closeMenu}>Projects</NavLink>
        <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/formation" onClick={closeMenu}>Formation</NavLink>
        <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/contact" onClick={closeMenu}>Contact</NavLink>
      </div>
    </div>
  )
}

export default Navbar