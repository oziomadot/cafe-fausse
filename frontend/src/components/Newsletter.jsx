import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        background: 'white',
        padding: '3rem',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <h1 style={{ color: '#2c3e50', textAlign: 'center', marginBottom: '2rem' }}>
          Newsletter
        </h1>
        <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '2rem' }}>
          Subscribe to our newsletter for updates, special events, and exclusive offers!
        </p>
        
        {!subscribed ? (
          <form onSubmit={handleSubmit} style={{ textAlign: 'center' }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                padding: '12px 16px',
                border: '2px solid #e0e6ed',
                borderRadius: '10px',
                fontSize: '1rem',
                width: '100%',
                maxWidth: '300px',
                marginBottom: '1rem'
              }}
            />
            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              Subscribe
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center', color: '#27ae60', marginBottom: '2rem' }}>
            <p>Thank you for subscribing!</p>
          </div>
        )}
        
        <div style={{ textAlign: 'center' }}>
          <Link 
            to="/reservations" 
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '15px 30px',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '1.1rem',
              fontWeight: '600',
              display: 'inline-block'
            }}
          >
            Reserve a Table
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Newsletter;
