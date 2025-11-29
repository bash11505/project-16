import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home-container">
      <h1>FOODY</h1>
      <nav className="top-menu" aria-label="main menu">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/help">Help Us</Link>
        <Link to="/login">Logout</Link>
      </nav>
      <br />
      <br />
      <br />
      
      <div className="big-buttons">
        <Link to="/donate">DONATE FOOD</Link>
        <Link to="/recipient">NEED FOOD </Link>
        <Link to="/supplier">FOOD SUPPLIER</Link>
      </div>
    </div>
  );
}

export default Home;

