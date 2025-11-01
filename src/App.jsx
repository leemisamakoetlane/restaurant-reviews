// src/App.jsx
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import MyReviews from './pages/MyReviews';
import AddReview from './pages/AddReview';
import RestaurantDetail from './pages/RestaurantDetail';

function App() {
  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-success mb-4">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">🍴 TasteTracker</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/restaurants">Restaurants</Link>
            <Link className="nav-link" to="/my-reviews">My Reviews</Link>
            <Link className="nav-link" to="/add-review">Add Review</Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/restaurants/:id" element={<RestaurantDetail />} />
          <Route path="/my-reviews" element={<MyReviews />} />
          <Route path="/add-review" element={<AddReview />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;