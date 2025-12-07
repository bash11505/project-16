import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/supplier.css';

function Supplier() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = () => {
    let storedRequests = JSON.parse(localStorage.getItem("foodRequests") || "[]");
    setRequests(storedRequests);
  };

  const takeFromDonor = (id) => {
    let storedRequests = JSON.parse(localStorage.getItem("foodRequests") || "[]");
    storedRequests = storedRequests.map(r => {
      if (r.id === id) r.status = "Food Taken 🍽️";
      return r;
    });
    localStorage.setItem("foodRequests", JSON.stringify(storedRequests));
    alert("Food taken from donor successfully!");
    loadRequests();
  };

  const donate = (id) => {
    let storedRequests = JSON.parse(localStorage.getItem("foodRequests") || "[]");
    storedRequests = storedRequests.filter(r => r.id !== id);
    localStorage.setItem("foodRequests", JSON.stringify(storedRequests));
    alert("You have donated food to the recipient! The request is removed.");
    loadRequests();
  };

  const donateToPoor = (id) => {
    let storedRequests = JSON.parse(localStorage.getItem("foodRequests") || "[]");
    storedRequests = storedRequests.filter(r => r.id !== id);
    localStorage.setItem("foodRequests", JSON.stringify(storedRequests));
    alert("You have donated food to poor people! The request is removed.");
    loadRequests();
  };

  return (
    <div className="supplier-container">
      <h1>Food Requests for Donation</h1>
      <div id="requestsContainer">
        {requests.length === 0 ? (
          <p>No requests available.</p>
        ) : (
          requests.map(req => (
            <div key={req.id} className="request">
              <p><b>Name:</b> {req.name}</p>
              <p><b>Phone:</b> {req.phone}</p>
              <p><b>Food Type:</b> {req.foodType}</p>
              <p><b>Urgency:</b> {req.urgency}</p>
              <p><b>Address:</b> {req.address}</p>
              <p><b>Status:</b> {req.status}</p>
              <button
                onClick={() => takeFromDonor(req.id)}
                disabled={req.status !== 'Pending'}
              >
                Food Taken from Donor
              </button>
              <button
                onClick={() => donate(req.id)}
                disabled={req.status !== 'Food Taken 🍽️'}
              >
                Donate to Recipient
              </button>
              <button
                onClick={() => donateToPoor(req.id)}
                disabled={req.status !== 'Food Taken 🍽️'}
              >
                Donate to Poor People
              </button>
            </div>
          ))
        )}
      </div>
      <nav>
        <Link to="/home">← Back to Home</Link>
      </nav>
    </div>
  );
}

export default Supplier;

