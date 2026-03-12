import React from "react";
import "./Navbar.css";
import logo1 from "../assets/logo1.png";
import { Link, NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img
            src={logo1}
            alt="logo"
            width="30"
            height="20"
            className="d-inline-block align-text-top me-2"
          />
          M5MOTORS
        </Link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        {/* Navigation Links */}
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>
          {/* <NavLink className="nav-link" to="/carparts">Car-Parts</NavLink> */}
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle"
              href="#"
              id="navbarDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Cars
            </a>

            <ul className="dropdown-menu">
              <li>
                <Link className="dropdown-item" to="/BMW">
                  BMW
                </Link>
              </li>

              <li>
                <Link className="dropdown-item" to="/Mercedes">
                  Mercedes
                </Link>
              </li>

              <li>
                <Link className="dropdown-item" to="/Audi">
                  Audi
                </Link>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>

              <li>
                <Link className="dropdown-item" to="/Newcollection">
                  New Collection
                </Link>
              </li>
            </ul>
          </li>
          <NavLink className="nav-link cart-icon" to="/cart">
    <i className="bi bi-cart3"></i>
  </NavLink>
        </div>

        {/* Search */}
        <form className="d-flex">
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search"
          />
          <button className="btn btn-outline-warning" type="submit">
            Search
          </button>
        </form>
      </div>
    </nav>
  );
};
