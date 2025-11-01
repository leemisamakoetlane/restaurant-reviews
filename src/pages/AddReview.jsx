// src/pages/AddReview.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function AddReview() {
  return (
    <div className="text-center py-5">
      <h2>Add a Restaurant Review</h2>
      <p>To add a review, please first browse restaurants:</p>
      <Link to="/restaurants" className="btn btn-success">Browse Restaurants</Link>
    </div>
  );
}