// src/pages/Restaurants.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Restaurants() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState('chicken');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
        const data = await res.json();
        setMeals(data.meals || []);
      } catch (err) {
        console.error("Failed to fetch meals", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, [search]);

  return (
    <div>
      <h2 className="mb-4">Restaurants & Dishes</h2>
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search for a dish or cuisine (e.g., pasta, beef)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading restaurants...</p>
      ) : (
        <div className="row">
          {meals.length === 0 ? (
            <p>No restaurants found. Try another search!</p>
          ) : (
            meals.map((meal) => (
              <div key={meal.idMeal} className="col-md-6 col-lg-4 mb-4">
                <div className="card h-100">
                  <img
                    src={meal.strMealThumb}
                    className="card-img-top"
                    alt={meal.strMeal}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{meal.strMeal}</h5>
                    <p className="card-text text-muted">{meal.strArea} Cuisine</p>
                    <Link
                      to={`/restaurants/${meal.idMeal}`}
                      state={{ meal }}
                      className="btn btn-success mt-auto"
                    >
                      View & Review
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}