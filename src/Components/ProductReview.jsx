import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";

export default function ProductReview({ show, onClose, onReviewSubmitted }) {
  const { id: productId } = useParams();
  
  const token = sessionStorage.getItem("token");

  const [formData, setFormData] = useState({
    rating: 0,
    heading: "",
    review: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleStarClick = (index) => {
    setFormData((prev) => ({
      ...prev,
      rating: index + 1
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    
    try {
      const res = await fetch("http://localhost:5000/api/ratings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token, // optional if not required by backend
        },
        body: JSON.stringify({
          product: productId,     // 👈 MUST be named "product"
          rating: formData.rating,
          heading: formData.heading, // 👈 Use "heading" instead of "title"
          review: formData.review // 👈 Use "review" instead of "comment"
        }),
      });
      const data = await res.json();

      if (res.ok) {
        toast.success("Your Review has been Added.")
        setMessage("Review submitted successfully!");
        setFormData({ rating: 0, title: "", comment: "" });

        if (onReviewSubmitted) onReviewSubmitted(); // ✅ Refetch reviews
        if (onClose) onClose(); // ✅ Close modal
      } 
      else {
        setMessage(data.message || "Failed to submit review");
      }
    } 
    catch (err) {
      console.error("Error:", err);
      setMessage("An error occurred. Please try again.");
    } 
    finally {
      setSubmitting(false);
    }
  };


  return (
   <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Write a Review</Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
      <form onSubmit={handleSubmit}>
        {/* Rating */}
        <div className="mb-3">
          <label className="form-label fw-bold">Overall Rating</label>
          <div>
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`fs-4 ${i < formData.rating ? "text-warning" : "text-secondary"}`}
                onClick={() => handleStarClick(i)}
                style={{ cursor: "pointer" }}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Headline */}
        <div className="mb-3">
          <label className="form-label fw-bold">Headline</label>
          <input
            type="text"
            name="heading"
            className="form-control"
            value={formData.heading}
            onChange={handleChange}
            placeholder="Summarize your review"
            required
            style={{resize: "none"}}
          />
        </div>

        {/* review */}
        <div className="mb-3">
          <label className="form-label fw-bold">Your Review</label>
          <textarea
            name="review"
            className="form-control"
            rows="4"
            value={formData.review}
            onChange={handleChange}
            placeholder="Write your experience..."
            required
          />
        </div>

        <button type="submit" className="btn btn-success" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Review"}
        </button>

        {message && <div className="mt-3 alert alert-info">{message}</div>}
      </form>
    </Modal.Body>
  </Modal>
  );
}
