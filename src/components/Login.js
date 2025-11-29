import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/FOOD.css';

function Login() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (name && password) {
      navigate('/home');
    }
  };

  return (
    <div className="login-container">
      <h1>WELCOME TO FOODY</h1>
      <h6>Reduce food wastage and improve food Donate</h6>

      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-name">Name:</label><br />
        <input
          type="text"
          id="login-name"
          name="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <label htmlFor="login-password">Password:</label><br />
        <input
          type="password"
          id="login-password"
          name="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br /><br />

        <button type="submit">Login</button>
        <Link to="/signup" className="back-btn">Register</Link>
      </form>
    </div>
  );
}

export default Login;

