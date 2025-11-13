import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Modal from "react-bootstrap/Modal";
import ProductReview from "./ProductReview" ;
import { toast } from "react-toastify";

const ProductInfo = () => {
  const [tab, setTab] = useState("product");
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const { id } = useParams();
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [userHasReviewed, setUserHasReviewed] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [targetReviewId, setTargetReviewId] = useState(null);


  const token = sessionStorage.getItem("token");
  
  const confirmDeleteReview = async () => {
    if (!targetReviewId) return;
    
    const userId = JSON.parse(sessionStorage.getItem("user"))?._id;
    const myReview = reviews.find(
      (r) => r.user?._id === userId && r.product === id
    );
    if (!myReview) 
      return alert("You have not submitted a review for this product.");

    try {
      const res = await fetch(`http://localhost:5000/api/ratings/${myReview._id}`, {
        method: "DELETE",
        headers: {
          Authorization: token,
        },
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Your Review has been deleted!")
        fetchData(); // ⬅️ Re-fetch updated reviews
        setUserHasReviewed(false);
        setShowDeleteConfirm(false);
        setTargetReviewId(null);
      } 
      else {
        alert(data.message || "Failed to delete review.");
      }
    } 
    catch (err) {
      console.error("Delete review error:", err);
      alert("An error occurred while deleting the review.");
    }
  };
  
  const fetchData = async () => {
    try {
      const [productRes, reviewsRes] = await Promise.all([
        fetch(`http://localhost:5000/api/products/${id}`),
        fetch(`http://localhost:5000/api/ratings/${id}`)
      ]);

      const productData = await productRes.json();
      const reviewsData = await reviewsRes.json();

      setProduct(productData);
      setReviews(reviewsData);

      const userId = JSON.parse(sessionStorage.getItem("user"))?._id;
      const alreadyReviewed = reviewsData.some((r) => r.user?._id === userId);
      setUserHasReviewed(alreadyReviewed);
    } 
    catch (error) {
      console.error("Error loading product info or reviews:", error);
    }
  };

  useEffect(() => {

    fetchData();
  }, [id]);

  // Calculate review distribution
  const getRatingDistribution = () => {
    const counts = [0, 0, 0, 0, 0]; // index 0 = 5 stars
    reviews.forEach((r) => {
      const rating = Math.floor(r.rating || 0);
      if (rating >= 1 && rating <= 5) {
        counts[5 - rating]++;
      }
    });
    const total = reviews.length || 1;
    return counts.map((c) => Math.round((c / total) * 100));
  };

  const ratingDistribution = getRatingDistribution();
  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

  return (
    <div className="container mt-5 py-5">
      {/* Tabs */}
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button className={`nav-link ${tab === "product" ? "active" : ""}`} onClick={() => setTab("product")}>
            Product Details
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${tab === "reviews" ? "active" : ""}`} onClick={() => setTab("reviews")}>
            Reviews
          </button>
        </li>
      </ul>

      <div className="tab-content">
        {tab === "product" && product && (
          <div className="tab-pane fade show active">
            <h5>Description</h5>
            <p>{product.description || "No description available."}</p>

            <h6>Storage Tips</h6>
            <p>{product.storageTips || "Store in a cool, dry place."}</p>

            {/* <p><strong>Unit:</strong> {product.stock || "1 unit"}</p> */}

            <h6>Disclaimer</h6>
            <p>
              Image shown is a representation and may slightly vary from the actual product.
              Every effort is made to maintain accuracy of all information displayed.
            </p>
          </div>
        )}

        {tab === "reviews" && (
          <div className="tab-pane fade show active">
            <h5>Customer Reviews</h5>
              {userHasReviewed ? (
                <button
                  className="btn btn-outline-danger my-3"
                  onClick={() => {
                    const userId = JSON.parse(sessionStorage.getItem("user"))?._id;
                    const myReview = reviews.find((r) => r.user?._id === userId && r.product === id);
                    if (myReview) {
                      setTargetReviewId(myReview._id);
                      setShowDeleteConfirm(true);
                    }
                  }}
                >
                  Delete Your Review
                </button>

              ) : (
                <button
                  className="btn btn-outline-dark my-3"
                  onClick={() => setShowReviewModal(true)}
                >
                  Write a Review
                </button>
              )}

              {/* Show Form Conditionally
              <ProductReview show={showReviewModal} onReviewSubmitted={fetchData} onClose={() => setshowReviewModal(false)} /> */}
              <ProductReview
                show={showReviewModal}
                onClose={() => setShowReviewModal(false)}
                onReviewSubmitted={() => {
                  setShowReviewModal(false);
                  setUserHasReviewed(true);
                  fetchData();
                }}
              />



            <div className="mb-3">
              <span className="fw-bold">{averageRating.toFixed(1)} out of 5</span>
              &nbsp;
              <small>({reviews.length} global ratings)</small>
            </div>

            {[5, 4, 3, 2, 1].map((star, index) => (
              <div className="d-flex align-items-center mb-2" key={index}>
                <div style={{ width: "50px" }}>{star} star</div>
                <div className="progress flex-fill" style={{ height: "10px" }}>
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${ratingDistribution[5 - star]}%` }}
                    aria-valuenow={ratingDistribution[5 - star]}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
                <div className="ms-2">{ratingDistribution[5 - star]}%</div>
              </div>
            ))}

            {reviews.length > 0 ? (
              reviews.map((review, i) => (
                <div className="review border p-3 rounded mb-3" key={i}>
                  <div className="d-flex align-items-center mb-2">
                    <img
                      src={review.user?.avatar || "https://randomuser.me/api/portraits/men/32.jpg"}
                      alt="reviewer"
                      className="rounded-circle me-2"
                      style={{ width: "40px", height: "40px" }}
                    />
                    <div>
                      <strong>{review.user?.name || "Anonymous"}</strong>
                      <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                        {new Date(review.createdAt).toLocaleDateString()}{" "}
                        <span className="text-success ms-2">Verified Purchase</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-warning">
                      {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                    </div>
                    <strong>{review.heading || "Review"}</strong>
                    <p>{review.review}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No reviews yet.</p>
            )}
          </div>
        )}
      </div>

      <Modal show={showDeleteConfirm} onHide={() => setShowDeleteConfirm(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete your review?
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={() => setShowDeleteConfirm(false)}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={confirmDeleteReview}>
            Yes, Delete
          </button>
        </Modal.Footer>
      </Modal>

    </div>
  );
};

export default ProductInfo;
