import { useState } from 'react';
import './Reservations.css';
import { NavLink } from 'react-router-dom';

function Reservations() {
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    time_slot: '', 
    guests: 1,
    newsletter: false
  });
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messageType, setMessageType] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setMessageType('');
    
    try {
      const res = await fetch('http://localhost:5000/api/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        setMessage(data.message);
        setMessageType('success');
        // Reset form on success
        setForm({ name: '', email: '', phone: '', time_slot: '', guests: 1 });
      } else {
        setMessage(data.message);
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="reservations-container">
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
      <div className="reservations-content">
        <h2 className="reservations-title">Reserve Your Table</h2>
        <p className="reservations-subtitle">
          Experience the finest dining at Café Fausse. Book your table today!
        </p>
        
        <form onSubmit={handleSubmit} className="reservation-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={e => handleInputChange('name', e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={form.email}
              onChange={e => handleInputChange('email', e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={form.phone}
              onChange={e => handleInputChange('phone', e.target.value)}
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="time_slot">Reservation Date & Time *</label>
              <input
                id="time_slot"
                type="datetime-local"
                value={form.time_slot}
                onChange={e => handleInputChange('time_slot', e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="guests">Number of Guests *</label>
              <select
                id="guests"
                value={form.guests}
                onChange={e => handleInputChange('guests', parseInt(e.target.value))}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
  <label>
    <input
      type="checkbox"
      checked={form.newsletter}
      onChange={e => handleInputChange('newsletter', e.target.checked)}
    />
    Subscribe to our newsletter
  </label>
</div>
          
          <button 
            type="submit" 
            className="reserve-button"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Reserve Table'}
          </button>
        </form>
        
        {message && (
          <div className={`message ${messageType}`}>
            {message}
          </div>
        )}
        
        <div className="reservation-info">
          <h3>Reservation Information</h3>
          <ul>
            <li>Reservations are held for 15 minutes past the scheduled time</li>
            <li>Maximum party size is 10 guests</li>
            <li>Please arrive 5 minutes before your reservation time</li>
            <li>Cancellations must be made at least 2 hours in advance</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Reservations;
