import { useState, useEffect } from 'react'
import logo from '../../assets/logocardekho.png'
import './TopNavbar.css'

function TopNavbar({ onMenuToggle, menuOpen }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className="top-navbar"
      id="top-navbar"
      style={{ boxShadow: scrolled ? '0 2px 8px rgba(0,0,0,0.08)' : 'none' }}
    >
      <div className="navbar-inner">
        {/* Logo */}
        <a href="#" className="logo-link" id="logo-link">
          <div className="logo">
            <div className="logo-icon">
              <img src={logo} alt="CarDekho logo" className="logo-img" />
            </div>
            <div className="logo-text">
              <span className="logo-main">CarDekho</span>
              <span className="logo-tagline">BADHTE INDIA KA BHAROSA</span>
            </div>
          </div>
        </a>

        {/* Search Bar */}
        <div className="search-container" id="search-container">
          <div className="search-bar">
            <div className="search-category" id="search-category">
              <span>All</span>
              <i className="fas fa-chevron-down"></i>
            </div>
            <div className="search-divider"></div>
            <div className="search-input-wrap">
              <i className="fas fa-search search-icon"></i>
              <input
                type="text"
                className="search-input"
                id="search-input"
                placeholder="Search or Ask a Question"
              />
            </div>
          </div>
        </div>

        {/* Right Controls */}
        <div className="nav-right" id="nav-right">
          <div className="nav-lang" id="nav-lang">
            <span>English</span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <button className="nav-wishlist" id="nav-wishlist" aria-label="Wishlist">
            <i className="far fa-heart"></i>
          </button>
          <a href="#" className="nav-login" id="nav-login">
            <i className="far fa-user-circle"></i>
            <span>Login / Register</span>
          </a>
        </div>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          id="hamburger"
          aria-label="Menu"
          onClick={onMenuToggle}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default TopNavbar
