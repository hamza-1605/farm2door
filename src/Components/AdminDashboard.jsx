import React, { useState , useEffect } from "react";
import { FaBoxOpen, FaChartLine, FaUsers, FaClipboardList, FaBell, FaComments, FaListUl, } from "react-icons/fa";
import { Button, Modal, Form, Toast } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import InventoryManagement from "./Profile/InventoryManagement";


const token = sessionStorage.getItem("token")

const AdminDashboard = () => {
  const [summaryStats, setSummaryStats] = useState([]);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [errorOrders, setErrorOrders] = useState("");
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [feedbacks, setFeedbacks] = useState([]);
  const [loadingFeedback, setLoadingFeedback] = useState(true);
  const [errorFeedback, setErrorFeedback] = useState("");
  const [visibleCount, setVisibleCount] = useState(6); // Show first 6


  const [showNotifModal, setShowNotifModal] = useState(false); 
  const [notificationType, setNotificationType] = useState("all");
  const [targetUserId, setTargetUserId] = useState("");
  const [notificationOption, setNotificationOption] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [showToast, setShowToast] = useState(false);


  const [section, setSection] = useState("orders");

  const fetchOrders = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        headers: {
          Authorization: token ,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();
      setOrders(data);
    } 
    catch (err) {
      setErrorOrders(err.message);
    } 
    finally {
      setLoadingOrders(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      if (!res.ok) 
        throw new Error("Failed to fetch products");

      const data = await res.json();
      setProducts(data);
    } 
    catch (err) {
      setError(err.message);
    } 
    finally {
      setLoading(false);
    }
  };

  const fetchFeedback = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/feedback", {
        headers: {
          Authorization: token ,
        },
      });

      if (!res.ok) 
        throw new Error("Failed to load feedback");

      const data = await res.json();
      setFeedbacks(data);
    } 
    catch (err) {
      setErrorFeedback(err.message);
    } 
    finally {
      setLoadingFeedback(false);
    }
  };
  
  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };


  const handleStatusChange = async (orderId, newStatus) => {
    try {
        const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: token ,
        },
        body: JSON.stringify({ status: newStatus }),
        });

        if (!res.ok) 
            throw new Error("Failed to update status");

        const updated = await res.json();
        setOrders((prevOrders) =>
        prevOrders.map((order) =>
            order._id === orderId ? updated.order : order
        )
        );
    } catch (err) {
        console.error("Status update failed:", err.message);
    }
  };


  const sendNotification = async () => {
    const finalMsg = notificationOption === "custom" ? customMessage : notificationOption;

    const payload = {
        userIds: notificationType === "all" ? ["all"] : [targetUserId],
        message: finalMsg,
        type: "system",
        sender: "Farm2Door",
    };

    try {
        const response = await fetch("http://localhost:5000/api/notifications", {
            method: "POST",
            headers: {
                Authorization: token, // update if stored differently
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error("Notification request failed");
        }

        const data = await response.json();

        setShowNotifModal(false);
        setCustomMessage("");
        setTargetUserId("");
        setNotificationOption("");
        setShowToast(true);
    } 
    catch (error) {
        console.error("Failed to send notification", error);
        alert("Notification failed to send.");
    }
    };



  useEffect(() => {
    // Simulate an API call
    setTimeout(() => {
        const mockStats = [
            { icon: <FaClipboardList size={24} />, label: "Orders", value: "1,250" },
            { icon: <FaChartLine size={24} />, label: "Sales", value: "PKR 1,200,000" },
            { icon: <FaBoxOpen size={24} />, label: "Products", value: "130" },
            { icon: <FaUsers size={24} />, label: "Users", value: "540" },
        ];
        setSummaryStats(mockStats);
        }, 500);

    fetchOrders(); 
    fetchProducts();
    fetchFeedback();
  }, [] );


  return (
    <div className="container px-4 py-4 position-relative">
      <div className="ms-3">
        <button 
          className="btn btn-outline-dark d-flex align-items-center gap-2"
          onClick={() => navigate('/')}
        >
          <i className="bi bi-arrow-left"></i> Go To Home
        </button>
      </div>
      <h1 className="mb-4 text-success text-center">Admin Dashboard</h1>

      {/* Summary Cards */}
      <div className="row g-4 mb-4">
        {summaryStats.map((stat, idx) => (
          <div className="col-md-3" key={idx}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body d-flex align-items-center justify-content-between" style={{backgroundColor: "#d0ecd0"}}>
                <div>
                  <h6 className="text-muted">{stat.label}</h6>
                  <h4 className="mb-0">{stat.value}</h4>
                </div>
                <div className="bg-light text-success p-3 rounded-circle">
                  {stat.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Section Toggle Cards */}
        <div className="my-5 row g-4 mb-4">
        <div className="col-md-4">
            <div
            className={`card text-center cursor-pointer shadow-sm hover ${
                section === "orders" ? "border-success border-2" : "custom-hover"
            }`}
            onClick={() => setSection("orders")}
            >
                <div className="card-body">
                    <FaListUl className="text-success mb-2" size={24} />
                    <h6 className="text-success">Recent Orders</h6>
                </div>
            </div>
        </div>
        <div className="col-md-4">
            <div
            className={`card text-center cursor-pointer shadow-sm hover ${
                section === "products" ? "border-success border-2" : "custom-hover"
            }`}
            onClick={() => setSection("products")}
            >
                <div className="card-body">
                    <FaBoxOpen className="text-success mb-2" size={24} />
                    <h6 className="text-success">Manage Products</h6>
                </div>
            </div>
        </div>
        <div className="col-md-4">
            <div
            className={`card text-center cursor-pointer shadow-sm hover ${
                section === "feedback" ? "border-success border-2" : "custom-hover"
            }`}
            onClick={() => setSection("feedback")}
            >
                <div className="card-body">
                    <FaComments className="text-success mb-2" size={24} />
                    <h6 className="text-success">Customer Feedback</h6>
                </div>
            </div>
        </div>
        </div>

        {/* Recent Orders Table */}
        {section === "orders" && (
        <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
            <h5 className="mb-0 text-success">Recent Orders</h5>
            <Button variant="outline-success" size="sm" onClick={() => setShowNotifModal(true)}>
                <FaBell className="me-2" />Send Notification
            </Button>
            </div>
            <div className="card-body table-responsive">
            <table className="table table-hover table-bordered mb-0">
                <thead className="table-success sticky-top">
                <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Total</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                    {loadingOrders ? (
                        <tr>
                        <td colSpan="6" className="text-center">Loading orders...</td>
                        </tr>
                    ) : errorOrders ? (
                        <tr>
                        <td colSpan="6" className="text-danger text-center">{errorOrders}</td>
                        </tr>
                    ) : orders.length === 0 ? (
                        <tr>
                        <td colSpan="6" className="text-center">No orders found</td>
                        </tr>
                    ) : (
                        orders.map((order) => (
                        <tr key={order._id}>
                            <td>{order.orderId}</td>
                            <td>{order.user?.name || "Unknown"}</td>
                            <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                            <td>
                            <span className={`badge bg-${getStatusColor(order.status)} text-center`}>{order.status}</span>
                            </td>
                            <td>PKR {order.totalPrice}</td>
                            <td>
                            {order.status === "Cancelled" ? (
                                <span className="text-muted fst-italic">Cancelled by user</span>
                                ) : (
                                <Form.Select
                                    size="sm"
                                    value={order.status}
                                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                >
                                    <option value="" disabled>-- Select Notification --</option>
                                    <option>Pending</option>
                                    <option>Packed</option>
                                    <option>Shipped</option>
                                    <option>Delivered</option>
                                </Form.Select>
                            )}


                            </td>
                        </tr>
                        ))
                    )}
                    </tbody>
            </table>
            </div>
        </div>
        )}

        {/* Inventory Section */}
        {section === "products" && (
        <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-white d-flex align-items-center">
                <FaBoxOpen className="me-2 text-success" />
                <h5 className="mb-0 text-success">Manage Products</h5>
            </div>
            <div className="card-body">
            <InventoryManagement />
            </div>
        </div>
        )}
      {/* s */}
        {/* Feedbacks Section */}
        {section === "feedback" && (
            <div className="card shadow-sm border-0 mb-4">
                <div className="card-header bg-white d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 text-success">Customer Feedback</h5>
                </div>
                <div className="card-body">
                    {loadingFeedback ? (
                    <p>Loading feedbacks...</p>
                    ) : errorFeedback ? (
                    <p className="text-danger">{errorFeedback}</p>
                    ) : feedbacks.length === 0 ? (
                    <p>No feedbacks available.</p>
                    ) : (
                    <>
                        {feedbacks.slice(0, visibleCount).map((fb, index) => (
                        <div key={index} className="mb-3 border-bottom pb-2">
                            <h6 className="text-success fw-bold mb-1">{fb.user?.name || "Anonymous"}</h6>
                            <p className="mb-0">{fb.message}</p>
                        </div>
                        ))}

                        {visibleCount < feedbacks.length && (
                        <div className="text-center mt-3">
                            <button className="btn btn-outline-success" onClick={handleLoadMore}>
                            Load More
                            </button>
                        </div>
                        )}
                    </>
                    )}
                </div>
                </div>
        )}

        {/* Notification Modal */}
        <Modal show={showNotifModal} onHide={() => setShowNotifModal(false)}>
            <Modal.Header closeButton>
            <Modal.Title>Send Notification</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <Form>
                <Form.Group className="mb-3">
                <Form.Label>Send To</Form.Label>
                <Form.Select value={notificationType} onChange={(e) => setNotificationType(e.target.value)}>
                    <option value="all">All Users (Promotions)</option>
                    <option value="specific">Specific User</option>
                </Form.Select>
                </Form.Group>

                {notificationType === "specific" && (
                <Form.Group className="mb-3">
                    <Form.Label>User ID</Form.Label>
                    <Form.Control
                    type="text"
                    placeholder="Enter user ID"
                    value={targetUserId}
                    onChange={(e) => setTargetUserId(e.target.value)}
                    />
                </Form.Group>
                )}

                <Form.Group className="mb-3">
                <Form.Label>Select Message</Form.Label>
                <Form.Select
                    value={notificationOption}
                    onChange={(e) => setNotificationOption(e.target.value)}
                >
                    
                    <option value="" disabled>-- Select Notification --</option>
                    <option value="pending">Your order is Pending.</option>
                    <option value="packed">Your order has been Packed.</option>
                    <option value="delivered">Your order has been delivered.</option>
                    <option value="custom">Custom message</option>
                </Form.Select>
                </Form.Group>

                {notificationOption === "custom" && (
                <Form.Group className="mb-3">
                    <Form.Label>Custom Message</Form.Label>
                    <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Write your message here..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    />
                </Form.Group>
                )}

                <Button
                    variant="success"
                    onClick={sendNotification}
                    disabled={!notificationOption || (notificationOption === "custom" && customMessage.trim() === "")}
                    >
                    Send Notification
                </Button>

            </Form>
            </Modal.Body>
        </Modal>

      {/* Toast Positioned Bottom-Right */}
      <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 9999 }}>
        <Toast onClose={() => setShowToast(false)} show={showToast} bg="success" delay={3000} autohide>
          <Toast.Body className="text-white">✅ Notification sent successfully!</Toast.Body>
        </Toast>
      </div>


    </div>
  );
};

function getStatusColor(status) {
  switch (status.toLowerCase()) {
    case "delivered": return "success";
    case "pending": return "warning";
    case "shipped": return "info";
    case "packed": return "secondary";
    default: return "dark";
  }
}

export default AdminDashboard;
