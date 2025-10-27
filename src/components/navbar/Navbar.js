import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div className="main-content ">
        <nav className="navbar">
          <ul className="navbar-list">
            {/* 
          <li className="navbar-item">
            <Link to="/" className="navbar-link  active" >About</Link>
            

          </li>

          <li className="navbar-item">
            <Link to ='/Resume' className="navbar-link" data-nav-link>Resume</Link>
           

          </li>

          <li className="navbar-item">
            <button className="navbar-link" data-nav-link>Portfolio</button>
            <Link to="Portfolio"></Link>
          </li>

          <li className="navbar-item">
            <button className="navbar-link" data-nav-link>Blog</button>
            <Link to="Blog"></Link>
          </li>

          <li className="navbar-item">
            <button className="navbar-link" data-nav-link>Contact</button>
            <Link to="Contact"></Link>
          </li> */}

            <li className="navbar-item">
              <Link to="/" className="navbar-link active">About</Link>
            </li>
            <li className="navbar-item">
              <Link to="/Resume" className="navbar-link">Resume</Link>
            </li>
            <li className="navbar-item">
              <Link to="/Portfolio" className="navbar-link">Portfolio</Link>
            </li>
            <li className="navbar-item">
              <Link to="/Blog" className="navbar-link">Blog</Link>
            </li>
            <li className="navbar-item">
              <Link to="/Contact" className="navbar-link">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}
export default Navbar
