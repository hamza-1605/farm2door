import React, { useState, useEffect } from "react";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null); // ← for custom cancel modal
  const [loading, setLoading] = useState(true); // loader
  // const [removeTarget, setRemoveTarget] = useState(null); // for custom remove modal

  const token = sessionStorage.getItem('token');

  const confirmCancel = async () => {
    if (!cancelTarget) return;

    try {
      const res = await fetch(`http://localhost:5000/api/orders/${cancelTarget._id}/cancel`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: token 
        }
      });

      const data = await res.json();

      if (res.ok) {
        // Optionally fetch orders again, or update locally:
        setOrders((prev) =>
          prev.map((order) =>
            order._id === cancelTarget._id ? { ...order, status: "Cancelled" } : order
          )
        );
      } else {
        alert(data.message || "Cancellation failed");
      }
    } 
    catch (err) {
      console.error("Cancel error:", err);
      alert("Something went wrong");
    }

    setCancelTarget(null);
  };

  const handleReorder = async (order) => {
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token , // Or your auth method
        },
        body: JSON.stringify({
          items: order.items.map((item) => ({
            product: item.product._id || item.product, // if already string
            quantity: item.quantity,
            price: item.price,
            selectedWeight: item.selectedWeight,
          })),
          address: order.address,
          totalPrice: order.totalPrice,
          paymentMethod: order.paymentMethod || "Cash on Delivery",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const toastEl = document.getElementById("reorderToast");
        if (toastEl) {
          const toast = new window.bootstrap.Toast(toastEl);
          toast.show();
        }

        // Optional: Refresh orders
        fetchOrders(); // You’ll define this next
      } 
      else {
        alert(data.message || "Failed to reorder");
      }
    } 
    catch (err) {
      console.error("Reorder error:", err);
      alert("Something went wrong while reordering.");
    }
  };

  // const removeCancelledOrder = async () => {
  //   try {
  //     const res = await fetch(`http://localhost:5000/api/orders/${removeTarget._id}/delete`, {
  //       method: "DELETE",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: token
  //       },
  //     });

  //     const data = await res.json();

  //     if (res.ok) {
  //       setOrders((prev) => prev.filter((order) => order.id !== removeTarget._id));
  //       fetchOrders();
  //     } 
  //     else {
  //       alert(data.message || "Failed to delete order.");
  //     }
  //   } catch (err) {
  //     console.error("Error deleting order:", err);
  //     alert("Something went wrong.");
  //   }
  // };

  const fetchOrders = async () => {
    setLoading(true); // show spinner
    try {
      const res = await fetch("http://localhost:5000/api/orders/my", {
        headers: { Authorization: token }
      });
      const data = await res.json();

      // ⬇️ Format placedAt date into .date for display
      const formattedDate = data.map(order => ({
        ...order,
        date: new Date(order.placedAt).toLocaleDateString('en-GB')
      }));

      setOrders(formattedDate);
    } 
    catch (err) {
      console.error("Error fetching orders", err);
    }
    finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);


  return (
    <div className="container mt-4">
      <h5>Your Previous Orders</h5>
      <div className="table-responsive">
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>Order #</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">No orders found.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.orderId}</td>
                  <td>{order.date}</td>
                  <td>Rs. {order.totalPrice}</td>
                  <td>{order.status}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-info me-2"
                      onClick={() => setSelectedOrder(order)}
                      data-bs-toggle="modal"
                      data-bs-target="#orderModal"
                    >
                      Order Details
                    </button>

                    {order.status.toLowerCase() === "pending" && (
                      <button
                        className="btn btn-sm btn-outline-danger me-2"
                        onClick={() => setCancelTarget(order)}
                        data-bs-toggle="modal"
                        data-bs-target="#cancelModal"
                      >
                        Cancel Order
                      </button>
                    )}

                    {/* {order.status.toLowerCase() === "cancelled" && (
                      <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() => setRemoveTarget(order)}
                      data-bs-toggle="modal"
                      data-bs-target="#removeModal"
                    >
                      Remove
                    </button>
                    )} */}
                    <button className="btn btn-sm btn-success me-2" onClick={() => handleReorder(order)}>Reorder</button>

                  </td>
                </tr>
              )
            ))}
          </tbody>
        </table> 
        )}
      </div>

      {/* Toast Notification */}
      <div
        className="toast-container position-fixed bottom-0 end-0 p-3"
        style={{ zIndex: 1055 }}
      >
        <div
          id="reorderToast"
          className="toast align-items-center text-bg-success border-0"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="d-flex">
            <div className="toast-body">
              ✅ Reorder placed successfully!
            </div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      <div
        className="modal fade"
        id="orderModal"
        tabIndex="-1"
        aria-labelledby="orderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="orderModalLabel">
                Order Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              {selectedOrder && (
                <>
                  <p>
                    <strong>Order ID:</strong> {selectedOrder.orderId}
                  </p>
                  <p>
                    <strong>Date:</strong> {selectedOrder.date}
                  </p>
                  <p>
                    <strong>Shipping Address:</strong>{" "}
                    {selectedOrder.address.street}, {selectedOrder.address.city}
                    , {selectedOrder.address.province},{" "}
                    {selectedOrder.address.postalCode}
                  </p>

                  <hr />

                  <h6 className="mt-4">Items</h6>
                  <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                    <table className="table table-sm table-bordered">
                      <thead
                        className="table-light"
                        style={{ position: "sticky", top: 0, zIndex: 1 }}
                      >
                        <tr>
                          <th>Item</th>
                          <th>Quantity</th>
                          <th>Unit Price</th>
                          <th>Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                    {selectedOrder.items.map((item, index) => {
                      const unit = parseFloat(item.price);
                      const subtotal = unit * item.quantity;

                      return (
                            <tr key={index}>
                              <td>{item.product.title} - {item.selectedWeight}</td>
                              <td>{item.quantity}</td>
                              <td>Rs. {item.price}</td>
                              <td>Rs. {subtotal.toFixed(2)}</td>
                            </tr>
                          );
                          })}
                      </tbody>
                    </table>
                  </div>

                  <div className="text-end mt-3">
                    <h6>
                      Total:{" "}
                      <span className="text-success">
                        Rs. {selectedOrder.totalPrice}
                      </span>
                    </h6>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      <div className="modal fade" id="cancelModal" tabIndex="-1" aria-labelledby="cancelModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-danger text-white">
              <h5 className="modal-title" id="cancelModalLabel">Cancel Order Confirmation</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="modal-body">
              {cancelTarget && (
                <p>
                  Are you sure you want to cancel <strong>{cancelTarget.orderId}</strong> placed on <strong>{cancelTarget.date}</strong>?
                </p>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">No, Keep Order</button>
              <button
                type="button"
                className="btn btn-danger"
                data-bs-dismiss="modal"
                onClick={confirmCancel}
              >
                Yes, Cancel Order
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Remove Confirmation Modal 
      <div className="modal fade" id="removeModal" tabIndex="-1" aria-labelledby="removeModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-secondary text-white">
              <h5 className="modal-title" id="removeModalLabel">Remove Cancelled Order</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="modal-body">
              <p>Are you sure you want to permanently remove this cancelled order?</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">No, Keep Order</button>
              <button
                type="button"
                className="btn btn-danger"
                data-bs-dismiss="modal"
                onClick={removeCancelledOrder}
              >
                Yes, Remove Order
              </button>
            </div>
          </div>
        </div>
      </div>
      */}


    </div>
  );
};

export default OrderHistory;
