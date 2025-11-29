import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Donate from './components/Donate';
import Login from './components/Login';
import Signup from './components/Signup';
import Supplier from './components/Supplier';
import Recipient from './components/Recipient';
import HelpUs from './components/HelpUs';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/supplier" element={<Supplier />} />
        <Route path="/recipient" element={<Recipient />} />
        <Route path="/help" element={<HelpUs />} />
      </Routes>
    </Router>
  );
}

export default App;

