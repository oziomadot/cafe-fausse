import React from 'react';
import { NavLink } from 'react-router-dom';
import './Home.css'; // Optional for custom styles
import interiorImage from '../assets/gallery-cafe-interior.webp'; // Use your actual image paths
import eventImage from '../assets/gallery-special-event.webp';

const Home = () => {
  return (
    <div className="home-container">
      <header className="header">
        <h1 className="restaurant-name">Café Fausse</h1>
        <nav className="nav-links">
        <NavLink to="/"
        style={({ isActive }) => ({
          textDecoration: isActive ? "underline" : "none"
        })}>
          Home</NavLink>
          <NavLink to="/menu"
          style={({ isActive }) => ({
            textDecoration: isActive ? "underline" : "none"
          })}>
            Menu</NavLink>
          <NavLink to="/reservations"
          style={({ isActive }) => ({
            textDecoration: isActive ? "underline" : "none"
          })}>
            Reservations</NavLink>
          <NavLink to="/about"
          style={({ isActive }) => ({
            textDecoration: isActive ? "underline" : "none"
          })}>
            About Us</NavLink>
          <NavLink to="/gallery"
          style={({ isActive }) => ({
            textDecoration: isActive ? "underline" : "none"
          })}>
            Gallery</NavLink>
        </nav>
      </header>

      <section className="hero-section">
        <img src={interiorImage} alt="Cafe Interior" className="hero-image" />
        <img src={eventImage} alt="Special Event" className="hero-image" />
      </section>

      <section className="info-section">
        <div className="info-box">
          <h2>Contact & Location</h2>
          <p><strong>Address:</strong> 1234 Culinary Ave, Suite 100, Washington, DC 20002</p>
          <p><strong>Phone:</strong> (202) 555-4567</p>
        </div>
        <div className="info-box">
          <h2>Opening Hours</h2>
          <p>Mon–Sat: 5:00 PM – 11:00 PM</p>
          <p>Sunday: 5:00 PM – 9:00 PM</p>
        </div>
      </section>
    </div>
  );
};

export default Home;

