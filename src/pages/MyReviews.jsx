// src/pages/MyReviews.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, deleteDoc, doc, updateDoc } from 'firebase/firestore';

export default function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'reviews'), (snapshot) => {
      const reviewsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setReviews(reviewsList);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      await deleteDoc(doc(db, 'reviews', id));
    }
  };

  const handleUpdate = async (id, currentComment) => {
    const newComment = prompt("Edit your review:", currentComment);
    if (newComment !== null && newComment.trim() !== "") {
      await updateDoc(doc(db, 'reviews', id), {
        comment: newComment.trim(),
        updatedAt: new Date()
      });
    }
  };

  if (loading) return <p>Loading your reviews...</p>;

  return (
    <div>
      <h2>My Restaurant Reviews</h2>
      {reviews.length === 0 ? (
        <div className="text-center py-5">
          <p>You haven't reviewed any restaurants yet.</p>
          <a href="/restaurants" className="btn btn-success">Browse Restaurants</a>
        </div>
      ) : (
        <div className="row">
          {reviews.map(review => (
            <div key={review.id} className="col-md-6 mb-4">
              <div className="card">
                <img
                  src={review.image}
                  className="card-img-top"
                  alt={review.name}
                  style={{ height: '180px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">{review.name}</h5>
                  <p className="text-muted">{review.area} • {review.category}</p>
                  <p><strong>Rating:</strong> {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
                  <p>{review.comment}</p>
                  <div>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleUpdate(review.id, review.comment)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(review.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}