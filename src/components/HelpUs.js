import React from 'react';
import { Link } from 'react-router-dom';

function HelpUs() {
  const styles = {
    body: {
      fontFamily: "'Poppins', sans-serif",
      background: 'linear-gradient(to bottom, #fff8e1, #ffe0b2)',
      height: '100vh',
      margin: 0,
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    h1: {
      color: '#e65100',
      marginTop: '30px',
      fontSize: '36px'
    },
    p: {
      color: '#444',
      fontSize: '18px',
      maxWidth: '600px',
      textAlign: 'center',
      margin: '10px 0 30px',
      lineHeight: '1.6'
    },
    helpContainer: {
      background: 'white',
      padding: '35px',
      borderRadius: '20px',
      width: '480px',
      boxShadow: '0 0 25px rgba(0, 0, 0, 0.2)',
      textAlign: 'left',
      transition: 'transform 0.3s ease'
    },
    helpOption: {
      backgroundColor: '#ff9800',
      color: 'black',
      padding: '12px',
      borderRadius: '12px',
      textAlign: 'center',
      margin: '12px 0',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    backBtn: {
      display: 'inline-block',
      marginTop: '25px',
      backgroundColor: '#f57c00',
      color: 'white',
      textDecoration: 'none',
      padding: '10px 25px',
      borderRadius: '10px',
      fontWeight: 'bold',
      transition: '0.3s'
    },
    footer: {
      position: 'absolute',
      bottom: '20px',
      textAlign: 'center',
      color: '#666',
      fontSize: '14px'
    }
  };

  return (
    <div style={styles.body}>
      <h1 style={styles.h1}>Help Us 🤝</h1>
      <p style={styles.p}>
        Join our mission to fight hunger and reduce food waste.  
        You can contribute in several meaningful ways:
      </p>

      <div style={styles.helpContainer}>
        <div
          style={styles.helpOption}
          onClick={() => alert('Redirecting to food donation form...')}
        >
          🍛 Donate Surplus Food
        </div>
        <div
          style={styles.helpOption}
          onClick={() => alert("Thank you for your interest! We'll contact you soon.")}
        >
          🙋‍♂️ Volunteer to Deliver Food
        </div>
        <div
          style={styles.helpOption}
          onClick={() => alert('Share our campaign with your friends and family!')}
        >
          📢 Spread Awareness
        </div>
        <div
          style={styles.helpOption}
          onClick={() => alert('Redirecting to monetary donation page...')}
        >
          💰 Contribute Funds
        </div>

        <Link to="/home" style={styles.backBtn}>← Back to Home</Link>
      </div>

      <footer style={styles.footer}>
        © 2025 FOODY | Serving Happiness 🍲
      </footer>
    </div>
  );
}

export default HelpUs;

