import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const SavedItems = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);

  const [itemToRemove, setItemToRemove] = useState(null);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [showClearAllModal, setShowClearAllModal] = useState(false);
  
  const token = sessionStorage.getItem('token');

  // Fetch wishlist from backend
  const fetchWishlist = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/profile", {
        headers: { Authorization: token }
      });

      const data = await res.json();
      // console.log(data);

      if (res.ok) {
        setWishlist(data.savedItems || []);
      } else {
        toast.error(data.message || "Failed to load wishlist");
      }
    } catch (err) {
      toast.error("Server error fetching wishlist");
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, [token]);


  // View Item Handler
  const viewItem = (id) => {
    navigate(`/product/${id}`);
  };

  // Remove item from wishlist
  const removeItem = async (productId) => {
    try {
      const res = await fetch("http://localhost:5000/api/users/wishlist", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: token
        },
        body: JSON.stringify({ action: "remove", productId })
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Item removed from wishlist");
        setWishlist(data.savedItems); // Server will send updated wishlist
      } else {
        toast.error(data.message || "Failed to remove item");
      }
    } catch (err) {
      toast.error("Server error while removing item");
    }
  };

  // Clear wishlist (remove all items one by one)
  const clearWishlist = async () => {
    for (const item of wishlist) {
      await removeItem(item._id);
    }
  };

  // Handlers
  const confirmRemove = () => {
    if (itemToRemove) {
      removeItem(itemToRemove._id);
      setItemToRemove(null);
      setShowRemoveModal(false);
    }
  };

  const confirmClearAll = () => {
    clearWishlist();
    setShowClearAllModal(false);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Saved Items</h5>
        {wishlist.length > 0 && (
          <button className="btn btn-danger btn-sm" onClick={() => setShowClearAllModal(true)}>
            Clear Wishlist
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center text-muted">Your wishlist is empty.</div>
      ) : (
        <div className="row">
          {wishlist.map((item) => (
            <div className="col-md-4 mb-4" key={item._id}>
              <div className="card h-100">
                <img
                  src={item.images?.[0] || "https://png.pngtree.com/png-clipart/20210227/ourmid/pngtree-1x1-rubik-s-cube-png-image_2965079.jpg"}
                  className="card-img-top"
                  alt={item.name}
                  style={{ objectFit: "cover", height: "180px" }}
                />
                <div className="card-body d-flex flex-column justify-content-between">
                  <h6 className="card-title">{item.title || "Unnamed Product"}</h6>
                  <p className="card-text text-success">{item.price ? `Rs. ${item.price[0]}` : "Price not available"}</p>
                  <div className="d-flex justify-content-between">
                    <button className="btn btn-outline-primary btn-sm" onClick={() => viewItem(item._id)}>
                      View Item
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => {
                        setItemToRemove(item);
                        setShowRemoveModal(true);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Confirm Remove Modal */}
      {showRemoveModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Removal</h5>
                <button className="btn-close" onClick={() => setShowRemoveModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to remove this item?</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowRemoveModal(false)}>Cancel</button>
                <button className="btn btn-danger" onClick={confirmRemove}>Remove</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Clear All Modal */}
      {showClearAllModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Clear Wishlist</h5>
                <button className="btn-close" onClick={() => setShowClearAllModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to clear your entire wishlist?</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowClearAllModal(false)}>Cancel</button>
                <button className="btn btn-danger" onClick={confirmClearAll}>Clear All</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedItems;
