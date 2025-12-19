import React, { useState } from 'react';
import '../styles/FeedbackForm.css';

function FeedbackForm({ movie, onClose, onSave }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/feedback/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          movieId: movie.imdbID,
          rating,
          comment
        }),
      });

      if (response.ok) {
        alert('Feedback saved successfully!');
        onSave();
        onClose();
      } else {
        alert('Failed to save feedback');
      }
    } catch (error) {
      console.error('Error saving feedback:', error);
      alert('Network error. Please try again.');
    }
  };

  return (
    <div className="feedback-overlay">
      <div className="feedback-form">
        <h3>Rate "{movie.Title}"</h3>
        
        <div className="rating-section">
          <p>Rating:</p>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`star ${rating >= star ? 'filled' : ''}`}
                onClick={() => setRating(star)}
              >
                ⭐
              </span>
            ))}
          </div>
        </div>

        <div className="comment-section">
          <label>Comment (optional):</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this movie..."
            rows="4"
          />
        </div>

        <div className="form-buttons">
          <button type="button" onClick={onClose} className="cancel-btn">
            Cancel
          </button>
          <button onClick={handleSubmit} className="save-btn">
            Save Feedback
          </button>
        </div>
      </div>
    </div>
  );
}

export default FeedbackForm;
