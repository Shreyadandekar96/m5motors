import React from "react";
import hero from "../assets/hero.jpg";
import "./Hero.css";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <div className="hero">
      <img src={hero} alt="hero" className="hero-img" />

      <div className="hero-text">
        <h1>Welcome to M5 Motors</h1>
        <p>Your trusted car parts showroom</p>
        <Link to="/carparts">
  <button>Explore Car Parts</button>
</Link>
      </div>
    </div>
  );
};