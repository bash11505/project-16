import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Recipient() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    foodType: '',
    urgency: 'normal',
    address: ''
  });
  const [showTracking, setShowTracking] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    const { name, phone, foodType, address } = formData;

    if (!name || !phone || !foodType || !address) {
      alert("Please fill all required fields.");
      return;
    }

    // Save request in localStorage
    let requests = JSON.parse(localStorage.getItem("foodRequests") || "[]");
    const requestId = Date.now();
    requests.push({
      id: requestId,
      name,
      phone,
      foodType,
      urgency: formData.urgency,
      address,
      status: "Pending"
    });
    localStorage.setItem("foodRequests", JSON.stringify(requests));

    setShowTracking(true);
    alert("Your food request has been submitted!");
  };

  const styles = {
    body: {
      fontFamily: "'Poppins', sans-serif",
      background: 'linear-gradient(to bottom, #fff8e1, #ffe0b2)',
      margin: 0,
      padding: '20px',
      textAlign: 'center'
    },
    h1: {
      color: '#e65100',
      marginTop: '20px'
    },
    form: {
      background: 'white',
      padding: '30px 35px',
      borderRadius: '20px',
      width: '400px',
      margin: '40px auto',
      boxShadow: '0 0 25px rgba(0,0,0,0.15)',
      textAlign: 'left',
      transition: 'transform 0.3s ease-in-out'
    },
    label: {
      fontWeight: 600,
      display: 'block',
      margin: '12px 0 6px',
      color: '#444'
    },
    input: {
      width: '100%',
      padding: '10px',
      borderRadius: '10px',
      border: '1px solid #ccc',
      fontSize: '15px',
      boxSizing: 'border-box',
      marginBottom: '12px',
      transition: 'border 0.3s'
    },
    button: {
      width: '100%',
      backgroundColor: '#ff9800',
      color: 'black',
      border: 'none',
      padding: '12px',
      fontSize: '17px',
      borderRadius: '10px',
      cursor: 'pointer',
      fontWeight: 'bold',
      transition: 'all 0.3s'
    },
    tracking: {
      display: showTracking ? 'block' : 'none',
      background: 'rgba(255, 243, 224, 0.95)',
      padding: '25px',
      borderRadius: '20px',
      width: '420px',
      margin: '30px auto',
      boxShadow: '0 0 20px rgba(0,0,0,0.2)',
      textAlign: 'left'
    },
    nav: {
      marginBottom: '20px'
    },
    navLink: {
      textDecoration: 'none',
      color: 'white',
      backgroundColor: '#f57c00',
      padding: '8px 20px',
      borderRadius: '8px',
      fontWeight: 'bold',
      transition: '0.3s'
    }
  };

  return (
    <div style={styles.body}>
      <h1 style={styles.h1}>WELCOME TO FOODY STORE 🍲</h1>

      <nav style={styles.nav}>
        <Link to="/home" style={styles.navLink}>← Back to Home</Link>
      </nav>

      <form style={styles.form} id="recipientForm">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <select
          name="foodType"
          value={formData.foodType}
          onChange={handleChange}
          style={styles.input}
          required
        >
          <option value="">Select Food Type</option>
          <option>Cooked Food</option>
          <option>Groceries</option>
          <option>Fruits & Vegetables</option>
          <option>Dry Rations</option>
        </select>
        <select
          name="urgency"
          value={formData.urgency}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="normal">Normal</option>
          <option value="urgent">Urgent</option>
        </select>
        <textarea
          name="address"
          rows="4"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <button type="button" onClick={handleSubmit} style={styles.button}>
          Submit Request
        </button>
      </form>

      <div style={styles.tracking} id="tracking">
        <h2 style={{ color: '#e65100', textAlign: 'center' }}>Food Delivery Tracking 🚚</h2>
        <p id="status">Status: Request received ✅</p>
      </div>
    </div>
  );
}

export default Recipient;

