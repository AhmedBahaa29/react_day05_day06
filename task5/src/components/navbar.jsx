import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <>
           <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
  <div className="container">

    {/* Logo */}
    <Link className="navbar-brand fw-bold fs-4 text-dark" to="/">
      🎬 Task 5
    </Link>

    {/* Toggle */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Links */}
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

        <li className="nav-item">
          <Link className="nav-link text-dark fw-semibold" to="/">
            Home
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-dark fw-semibold" to="/movie/add">
            Add Movie
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-dark fw-semibold" to="/About">
            About
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-dark fw-semibold" to="/Contactus">
            Contact
          </Link>
        </li>


      </ul>
    </div>
  </div>
</nav>
        </>
    );
}

export default Navbar;
