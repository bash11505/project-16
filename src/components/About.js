import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>About FOODY</h1>
      <p>
        FOODY is a platform created to <b>reduce food wastage</b> and 
        <b>improve food security</b> in our communities.  
        Every day, large amounts of food go to waste while many people 
        struggle to get a proper meal. FOODY connects donors, recipients, 
        and volunteers to make sure good food reaches those who need it most.
      </p>

      <h1>Our Mission</h1>
      <p>
        Our mission is simple: <i>"Save Food, Share Food, Serve Humanity."</i>  
        We aim to build a network where individuals, hotels, restaurants, 
        and households can donate surplus food safely and responsibly.
      </p>
      <h1>How FOODY Works</h1>
      <ul>
        <li><b>Donors</b> contribute fresh, hygienic food.</li>
        <li><b>Volunteers</b> or delivery partners collect and distribute it.</li>
        <li><b>Recipients</b> get the food they need with dignity and respect.</li>
      </ul>

      <h1>Why FOODY?</h1>
      <p>
        - 🛡️To fight hunger in society. <br />
        - 📉To reduce unnecessary food waste. <br />
        - ➡️To create awareness about sharing and caring. <br />
        - 🧮To build a community that values humanity.  
      </p>
      <h1>Donors 🍲</h1>
      <p>
        donors can donate the food and donor can apply for food. all people are eligible for this website 
      </p>
      <h4>requiremnets when donating food  </h4>
      <p>
        1.Donate the food in some plastic box <br />
        2.if it is avaible gas or fire  heat 🔥,some time for freshness before donating the food <br />
        3.dont donate 1 day or more than one day before food<br />
        4.if you intrested in food donating 🛵, directly you can donate the food to recipients<br />
        NOTE: make sure , if you donating the food to very poor people if they have dont have mobile you have to upload a picture to us from your Foody Account<br />
      </p>
      <h1>Recipients</h1>
      <p>
        1.enter your exact location 📍and kept you mobile in availble while  delivery boy  call<br />
        2.avoid negitive reviews and negitive ratings ❌ even if the food is good<br />
        3.dont waste the food if you recieve ❌, atleast kept the food to animals around you<br />
      </p>
      <h1> Food security</h1>
      <p>
        🥗 Tips to Secure Food at Home<br />
        1. Storage<br />
        Keep cooked food in airtight containers.<br />
        Store perishable items (milk, meat, vegetables) in the refrigerator immediately.<br />
        Use the freezer for long-term storage.<br />

        2. Temperature<br />
        Refrigerated food: keep at below 5°C.<br />
        Hot food: keep above 60°C if not eating immediately.<br />
        Avoid keeping cooked food at room temperature for more than 2 hours.<br />

        3. Hygiene<br />
        Always wash hands before cooking or eating.<br />
        Wash fruits and vegetables before storing and eating.<br />
        Clean utensils, chopping boards, and kitchen surfaces regularly.<br />

        4. Leftovers<br />
        Store leftovers in the fridge within 2 hours of cooking.<br />
        Consume them within 1–2 days.<br />
        Reheat thoroughly before eating.<br />

        5. Dry Foods<br />
        Store grains, pulses, and spices in dry, airtight containers to avoid moisture.<br />
        Keep them away from insects by adding natural repellents (like neem leaves or bay leaves).<br />

        6. First In, First Out (FIFO) Rule<br />
        Use older food items first before opening new packs.<br />
        Always check expiry dates.<br />
        &nbsp;
      </p>
      <nav>
        <Link to="/home"><button type="button">back to home</button></Link>
      </nav>
    </div>
  );
}

export default About;

