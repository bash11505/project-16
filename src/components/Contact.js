import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Contact.css';

function Contact() {
  const [feedback, setFeedback] = useState('');
  const [comments, setComments] = useState([]);

  const submitFeedback = () => {
    const text = feedback.trim();

    if (text === "") {
      alert("Please write some feedback before submitting!");
      return;
    }

    // Add the comment
    const newComment = {
      id: Date.now(),
      text: text
    };
    setComments([newComment, ...comments]);
    setFeedback('');
  };

  return (
    <div className="contact-container">
      <div className="contact-box">
        <h1>📞 Contact Us</h1>
        <p><span>Email:</span> support@foody.com</p>
        <p><span>Phone:</span> +91 93911 60842</p>
        <p><span>Instagram:</span> @foody</p>

        <hr style={{ margin: '25px 0', border: '0.5px solid #ccc' }} />

        <h1>📝 Feedback</h1>
        <p>Your feedback helps us improve and serve better!</p>
        <textarea
          id="feedbackInput"
          placeholder="Write your feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        /><br />
        <button onClick={submitFeedback}>Submit</button>
        <Link to="/home"><button type="button">Back to Home</button></Link>
      </div>

      {/* Live comments section */}
      <div className="comments" id="commentsSection">
        <h2>💬 Comments</h2>
        {comments.map(comment => (
          <div key={comment.id} className="comment">
            <strong>Anonymous:</strong> {comment.text}
          </div>
        ))}
      </div>

      <footer>© 2025 Foody Store | Spreading Happiness Through Food</footer>
    </div>
  );
}

export default Contact;

