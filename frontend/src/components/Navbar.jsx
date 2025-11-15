import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FaUsers, FaQuestionCircle, FaLock, FaSignOutAlt, FaHome } from 'react-icons/fa';
import { SiHackaday } from 'react-icons/si';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isScrolled, setIsScrolled] = useState(false);

  // ✅ Handle scroll shrink effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) setIsScrolled(true);
      else setIsScrolled(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setToken(localStorage.getItem('token'));
  }, [location]);

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const isActive = (path) => (location.pathname === path ? 'active-link' : '');

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark shadow-sm fixed-top custom-navbar ${
        isScrolled ? 'scrolled' : ''
      }`}
    >
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <SiHackaday className="me-2 fs-3 logo-icon" />
          <span className="brand-text">
            HACKATHON <span className="year-gradient">2026</span>
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/')}`} to="/">
                <FaHome className="me-1" /> Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/team')}`} to="/team">
                <FaUsers className="me-1" /> Team
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/quiz')}`} to="/quiz">
                <FaQuestionCircle className="me-1" /> Round 1
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/submission')}`} to="/submission">
                <FaQuestionCircle className="me-1" /> Round 2
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/round3')}`} to="/round3">
                <FaQuestionCircle className="me-1" /> Round 3
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/admin')}`} to="/admin">
                <FaLock className="me-1" /> Admin
              </Link>
            </li>

            <li className="nav-item ms-2">
              {token ? (
                <button className="btn btn-danger btn-sm px-3 d-flex align-items-center" onClick={logout}>
                  <FaSignOutAlt className="me-1" /> Logout
                </button>
              ) : (
                <Link className="btn btn-success btn-sm px-3" to="/login">
                  Login
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
