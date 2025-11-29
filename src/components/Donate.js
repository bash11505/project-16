import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Donate.css';

function Donate() {
  const [foodItems, setFoodItems] = useState({
    rice: 'Select',
    vegetableCurry: 'Select',
    nonVeg: 'Select',
    curd: 'Select',
    leafyCurry: 'Select',
    fruits: 'Select',
    breakfast: 'Select'
  });
  const [cookTime, setCookTime] = useState('Select');
  const [ingredients, setIngredients] = useState('');

  const handleFoodChange = (food, value) => {
    setFoodItems(prev => ({ ...prev, [food]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Food donation submitted successfully!');
  };

  return (
    <div className="donate-container">
      <h1>WELCOME DONORS</h1>

      <nav>
        <Link to="/home">Back to Home</Link>
      </nav>

      <p>Note: Donate fresh food only. Do NOT donate food older than 1 day.</p>

      <h3>🍽️ Select the food items you have</h3>

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Food Item</th>
            <th>Image</th>
            <th>Select Option</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rice</td>
            <td><img src="/a.jpg" alt="Rice" width="80" /></td>
            <td>
              <select value={foodItems.rice} onChange={(e) => handleFoodChange('rice', e.target.value)}>
                <option>Select</option>
                <option>Available</option>
                <option>Not Available</option>
              </select>
            </td>
          </tr>

          <tr>
            <td>Vegetable Curry</td>
            <td><img src="/b.jpg" alt="Vegetable Curry" width="80" /></td>
            <td>
              <select value={foodItems.vegetableCurry} onChange={(e) => handleFoodChange('vegetableCurry', e.target.value)}>
                <option>Select</option>
                <option>Available</option>
                <option>Not Available</option>
              </select>
            </td>
          </tr>

          <tr>
            <td>Non-Veg Items</td>
            <td><img src="/c.jpg" alt="Non-Veg Items" width="80" /></td>
            <td>
              <select value={foodItems.nonVeg} onChange={(e) => handleFoodChange('nonVeg', e.target.value)}>
                <option>Select</option>
                <option>Available</option>
                <option>Not Available</option>
              </select>
            </td>
          </tr>

          <tr>
            <td>Curd</td>
            <td><img src="/d.jpg" alt="Curd" width="80" /></td>
            <td>
              <select value={foodItems.curd} onChange={(e) => handleFoodChange('curd', e.target.value)}>
                <option>Select</option>
                <option>Available</option>
                <option>Not Available</option>
              </select>
            </td>
          </tr>

          <tr>
            <td>Leafy Curry</td>
            <td><img src="/e.jpg" alt="Leafy Curry" width="80" /></td>
            <td>
              <select value={foodItems.leafyCurry} onChange={(e) => handleFoodChange('leafyCurry', e.target.value)}>
                <option>Select</option>
                <option>Available</option>
                <option>Not Available</option>
              </select>
            </td>
          </tr>

          <tr>
            <td>Fruits</td>
            <td><img src="/f.jpg" alt="Fruits" width="80" /></td>
            <td>
              <select value={foodItems.fruits} onChange={(e) => handleFoodChange('fruits', e.target.value)}>
                <option>Select</option>
                <option>Available</option>
                <option>Not Available</option>
              </select>
            </td>
          </tr>

          <tr>
            <td>Breakfast</td>
            <td><img src="/g.jpg" alt="Breakfast" width="80" /></td>
            <td>
              <select value={foodItems.breakfast} onChange={(e) => handleFoodChange('breakfast', e.target.value)}>
                <option>Select</option>
                <option>Available</option>
                <option>Not Available</option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>

      <br />

      <h3>⌛ Select how many hours ago you cooked</h3>
      <br />
      <br />
      <br />

      <select value={cookTime} onChange={(e) => setCookTime(e.target.value)}>
        <option>Select</option>
        <option>Within 1 Hour</option>
        <option>1 Hour</option>
        <option>2 Hours</option>
        <option>3 Hours</option>
        <option>4 Hours</option>
        <option>5 Hours</option>
        <option>6 Hours</option>
        <option>7 Hours</option>
        <option>More than 8 Hours</option>
      </select>

      <br /><br />

      <textarea
        rows="10"
        cols="50"
        placeholder="Ingredients used in your food item..."
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      />

      <br /><br />

      <button type="submit" onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Donate;

