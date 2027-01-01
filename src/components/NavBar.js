import React from 'react'
import PropTypes from 'prop-types'
import { Link, NavLink } from 'react-router-dom'
import categories, { capitalizeFirstLetter } from '../categories'

const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`

const NavBar = ({ mode, toggleMode }) => {
  return (
    <div>
      <nav className={`navbar fixed-top navbar-expand-lg navbar-${mode} bg-${mode}`}>
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            News Now
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className={linkClass} to="/" end>
                  Home
                </NavLink>
              </li>
              {categories.map((category) => (
                <li className="nav-item" key={category}>
                  <NavLink className={linkClass} to={`/${category}`}>
                    {capitalizeFirstLetter(category)}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className={`form-check form-switch text-${mode === 'light' ? 'dark' : 'light'}`}>
              <input
                className="form-check-input"
                onClick={toggleMode}
                type="checkbox"
                role="switch"
                aria-checked={mode === 'dark'}
                id="flexSwitchCheckDefault"
              />
              <label className="form-check-label" htmlFor="flexSwitchCheckDefault">
                DarkMode
              </label>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

NavBar.propTypes = {
  mode: PropTypes.string.isRequired,
  toggleMode: PropTypes.func.isRequired,
}

export default NavBar
