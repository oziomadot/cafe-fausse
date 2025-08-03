import React, { useState } from 'react';

import './Gallery.css';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { NavLink } from 'react-router-dom';

import interiorImage from '../assets/gallery-cafe-interior.webp';
import eventImage from '../assets/gallery-special-event.webp';
import dish1 from '../assets/dish-1.png';
import dish2 from '../assets/dish-2.png';
import kitchen from '../assets/kitchen.png';

const imageList = [
  interiorImage,
  dish1,
  dish2,
  eventImage,
  kitchen
];

const Gallery = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  return (
    <div className="gallery-container">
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
      <h2 className="gallery-title">Gallery</h2>

      <section className="image-grid">
        {imageList.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Gallery ${index}`}
            className="gallery-img"
            onClick={() => {
              setPhotoIndex(index);
              setIsOpen(true);
            }}
          />
        ))}
      </section>

      
      <Lightbox
  open={isOpen}
  close={() => setIsOpen(false)}
  slides={imageList.map(src => ({ src }))}
  index={photoIndex}
  on={{
    view: ({ index }) => setPhotoIndex(index)
  }}
/>


      

      <section className="awards-section">
     
        <h3>Awards</h3>
        <ul>
          <li>Culinary Excellence Award – 2022</li>
          <li>Restaurant of the Year – 2023</li>
          <li>Best Fine Dining Experience – Foodie Magazine, 2023</li>
        </ul>
      </section>

      <section className="reviews-section">
        <h3>Customer Reviews</h3>
        <blockquote>
          “Exceptional ambiance and unforgettable flavors.” – <em>Gourmet Review</em>
        </blockquote>
        <blockquote>
          “A must-visit restaurant for food enthusiasts.” – <em>The Daily Bite</em>
        </blockquote>
      </section>
    </div>
  );
};

export default Gallery;
