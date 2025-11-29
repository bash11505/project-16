import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/signup.css';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (name && email && password && code) {
      navigate('/home');
    }
  };

  return (
    <div className="signup-container">
      <h3>SIGN UP</h3>
      <form onSubmit={handleSubmit}>
        <label htmlFor="signup-name">Name:</label><br />
        <input
          type="text"
          id="signup-name"
          name="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <label htmlFor="signup-email">Email:</label><br />
        <input
          type="email"
          id="signup-email"
          name="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br /><br />

        <label htmlFor="signup-password">Password:</label><br />
        <input
          type="password"
          id="signup-password"
          name="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br /><br />

        <input
          type="text"
          id="signup-code"
          name="code"
          placeholder="Enter code in your mail"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Signup;

