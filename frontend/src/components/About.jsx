import React, { useState } from 'react';
import './About.css';
import { NavLink } from 'react-router-dom';

const About = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setStatus('Please enter a valid email.');
      return;
    }

    // Example: Send to backend
    fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    })
      .then((res) => {
        if (res.ok) {
          setStatus('Thank you for subscribing!');
          setEmail('');
        } else {
          setStatus('Subscription failed. Try again.');
        }
      })
      .catch(() => setStatus('Error connecting to server.'));
  };

  return (
    <div className="about-container">
      <header className="header">
        <h1 className="restaurant-name">Café Fausse</h1>
        <nav className="nav-links">
          <NavLink to="/" style={({ isActive }) => ({ textDecoration: isActive ? "underline" : "none" })}>Home</NavLink>
          <NavLink to="/menu" style={({ isActive }) => ({ textDecoration: isActive ? "underline" : "none" })}>Menu</NavLink>
          <NavLink to="/reservations" style={({ isActive }) => ({ textDecoration: isActive ? "underline" : "none" })}>Reservations</NavLink>
          <NavLink to="/about" style={({ isActive }) => ({ textDecoration: isActive ? "underline" : "none" })}>About Us</NavLink>
          <NavLink to="/gallery" style={({ isActive }) => ({ textDecoration: isActive ? "underline" : "none" })}>Gallery</NavLink>
        </nav>
      </header>

      <h2 className="about-subtitle">About Café Fausse</h2>

      <section className="about-section">
        <h3 className="section-heading">Our Story</h3>
        <p className="section-text">
          Founded in 2010 by Chef Antonio Rossi and restaurateur Maria Lopez, Café Fausse blends traditional Italian flavors with modern culinary innovation.
          Our mission is to provide an unforgettable dining experience that reflects both quality and creativity. From humble beginnings, Café Fausse has grown
          into one of the city’s most cherished fine-dining destinations.
        </p>
      </section>

      <section className="about-section">
        <h3 className="section-heading">Meet the Founders</h3>
        <div className="founder-profile">
          <h4>Chef Antonio Rossi</h4>
          <p>
            A master of Italian cuisine, Chef Antonio brings over 25 years of experience to the Café Fausse kitchen. Trained in Florence and Rome, his culinary
            philosophy is rooted in authenticity, seasonality, and bold innovation. His signature dishes reflect a balance between tradition and creativity,
            delighting both new and returning guests.
          </p>
        </div>

        <div className="founder-profile">
          <h4>Maria Lopez</h4>
          <p>
            With a background in hospitality management and a deep passion for service, Maria Lopez built Café Fausse into a refined yet welcoming experience.
            Her leadership ensures that every guest feels at home, while her focus on sustainability has made Café Fausse a pioneer in sourcing local and organic ingredients.
          </p>
        </div>
      </section>

      <section className="about-section">
        <h3 className="section-heading">Our Commitment</h3>
        <p className="section-text">
          At Café Fausse, we believe that fine dining should be memorable, sustainable, and inclusive. We are committed to using locally sourced ingredients,
          supporting regional farmers, and crafting dishes that celebrate both culture and creativity. Every plate tells a story, and every guest is part of it.
        </p>
      </section>

      {/* Newsletter Signup Form */}
      <section className="about-section newsletter-section">
        <h3 className="section-heading">Join Our Newsletter</h3>
        <p className="section-text">Stay updated with our latest menus, events, and offers!</p>
        <form onSubmit={handleSubmit} className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Subscribe</button>
        </form>
        {status && <p className="status-message">{status}</p>}
      </section>
    </div>
  );
};

export default About;
