// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="text-center py-5">
      <h1 className="display-4">Welcome to TasteTracker</h1>
      <p className="lead">Discover amazing restaurants and share your dining experiences!</p>
      <div className="mt-4">
        <Link to="/restaurants" className="btn btn-success btn-lg me-3">Browse Restaurants</Link>
        <Link to="/my-reviews" className="btn btn-outline-success btn-lg">My Reviews</Link>
      </div>
    </div>
  );
}