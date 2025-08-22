import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {

    const colorchange = ({isActive}) => {
        return {
          color : isActive ? "#ff3300" : "white",
        }
    }
  return (
    <header className="navbar">
    <div className="logo">MyWebsite</div>
    <nav>
      <div className="nav-links">
        <NavLink style={colorchange} to="">Home</NavLink>
        <NavLink style={colorchange} to="about">About</NavLink>
        <NavLink style={colorchange} to="contact">Contact</NavLink>
        <NavLink style={colorchange} to="movies">Movies</NavLink>
      </div>
    </nav>
    <div className="cta">
      <NavLink to="sign-up" className="button">Sign Up</NavLink>
    </div>
  </header>
  )
}
