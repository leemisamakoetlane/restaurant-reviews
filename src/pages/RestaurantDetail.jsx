// src/pages/RestaurantDetail.jsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function RestaurantDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const meal = location.state?.meal;

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!meal) {
    return <p className="text-danger">Restaurant not found.</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return alert("Please write a review!");

    try {
      await addDoc(collection(db, 'reviews'), {
        type: 'restaurant',
        name: meal.strMeal,
        idMeal: meal.idMeal,
        image: meal.strMealThumb,
        area: meal.strArea,
        category: meal.strCategory,
        rating: Number(rating),
        comment: comment.trim(),
        createdAt: serverTimestamp(),
      });
      alert("Review submitted! 🎉");
      navigate('/my-reviews');
    } catch (err) {
      console.error("Error adding review:", err);
      alert("Failed to submit review.");
    }
  };

  return (
    <div>
      <h2>{meal.strMeal}</h2>
      <img
        src={meal.strMealThumb}
        className="img-fluid rounded mb-3"
        alt={meal.strMeal}
        style={{ maxHeight: '400px', objectFit: 'cover' }}
      />
      <p><strong>Cuisine:</strong> {meal.strArea}</p>
      <p><strong>Category:</strong> {meal.strCategory}</p>

      <h3 className="mt-4">Write a Review</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Rating (1-5)</label>
          <select
            className="form-select"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>{'★'.repeat(num)}{'☆'.repeat(5 - num)}</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Your Review</label>
          <textarea
            className="form-control"
            rows="4"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What did you think of this dish?"
          />
        </div>

        <button type="submit" className="btn btn-success">Submit Review</button>
        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate(-1)}
        >
          Back
        </button>
      </form>
    </div>
  );
}