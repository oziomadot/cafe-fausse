import React from 'react';
import './Menu.css';
import { NavLink } from 'react-router-dom';

const menuData = {
  Starters: [
    { name: 'Bruschetta', description: 'Fresh tomatoes, basil, olive oil, and toasted baguette slices', price: 8.50 },
    { name: 'Caesar Salad', description: 'Crisp romaine with homemade Caesar dressing', price: 9.00 }
  ],
  'Main Courses': [
    { name: 'Grilled Salmon', description: 'Served with lemon butter sauce and seasonal vegetables', price: 22.00 },
    { name: 'Ribeye Steak', description: '12 oz prime cut with garlic mashed potatoes', price: 28.00 },
    { name: 'Vegetable Risotto', description: 'Creamy Arborio rice with wild mushrooms', price: 18.00 }
  ],
  Desserts: [
    { name: 'Tiramisu', description: 'Classic Italian dessert with mascarpone', price: 7.50 },
    { name: 'Cheesecake', description: 'Creamy cheesecake with berry compote', price: 7.00 }
  ],
  Beverages: [
    { name: 'Red Wine (Glass)', description: 'A selection of Italian reds', price: 10.00 },
    { name: 'White Wine (Glass)', description: 'Crisp and refreshing', price: 9.00 },
    { name: 'Craft Beer', description: 'Local artisan brews', price: 6.00 },
    { name: 'Espresso', description: 'Strong and aromatic', price: 3.00 }
  ]
};

const Menu = () => {
  return (
    <div className="menu-container">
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
      <h2 className="menu-subtitle">Our Menu</h2>
      {Object.keys(menuData).map((category) => (
        <div key={category} className="menu-section">
          <h3 className="menu-category">{category}</h3>
          <ul className="menu-list">
            {menuData[category].map((item, index) => (
              <li key={index} className="menu-item">
                <div className="menu-item-info">
                  <h4 className="item-name">{item.name}</h4>
                  <p className="item-description">{item.description}</p>
                </div>
                <span className="item-price">${item.price.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Menu;
