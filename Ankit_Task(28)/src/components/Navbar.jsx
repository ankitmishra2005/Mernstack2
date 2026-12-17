import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/dashboard" className="logo">
        <span className="logo-mark">N</span>
        <span>NORTHSTAR<span className="logo-light"> JOURNAL</span></span>
      </NavLink>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </nav>

      <div className="nav-actions">
        <NavLink to="/login" className="login-link">Log in</NavLink>
        <NavLink to="/signup" className="signup-link">Get started <span>↗</span></NavLink>
      </div>
    </header>
  );
}