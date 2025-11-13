import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


const AddToCart = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [hasPreviousOrders, setHasPreviousOrders] = useState(false);

  const token = sessionStorage.getItem("token") ;
  
  const toggleSidebar = () => setIsOpen(!isOpen);
  
  // Close cart when clicking on overlay
  const handleOverlayClick = () => setIsOpen(false);

  const increment = (index) => {
    const item = cartItems[index];
    updateCartItem(item.product._id, item.selectedWeight, 1);
  };

  const decrement = (index) => {
    const item = cartItems[index];
    if (item.quantity > 1) {
      updateCartItem(item.product._id, item.selectedWeight, -1);
    }
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );



  const getCart = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/cart', {
        method: "GET",
        headers: { Authorization: token }
      });
      const cartData = await res.json();
      // console.log(cartData.items)
      setCartItems(cartData.items || []);
    } 
    catch (error) {
      console.error("Failed to load cart" , error);
    }
  };

  const updateCartItem = async (productId, selectedWeight, quantity) => {
    try {
      const res = await fetch('http://localhost:5000/api/cart/add', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token
        },
        body: JSON.stringify({ product: productId, selectedWeight, quantity })
      });

      if (res.ok) {
        const cartData = await res.json();
        setCartItems(cartData.cart.items);
        // toast.success("Cart updated");
      } else {
        console.error("Failed to update cart");
      }
    } 
    catch (error) {
      console.error("Server error while updating cart" , error);
    }
  };

  const removeItem = async (index) => {
    const item = cartItems[index];
    try {
      const res = await fetch('http://localhost:5000/api/cart/remove', {
        method: "DELETE",
        headers: { "Content-Type": "application/json", Authorization: token },
        body: JSON.stringify({ productId: item.product._id, selectedWeight: item.selectedWeight })
      });

      if (res.ok) {
        const cartData = await res.json();
        setCartItems(cartData.items || []);
        toast.success("Item removed from cart");
      } 
      else {
        toast.error("Failed to remove item");
      }
    } catch (error) {
      console.error("Server error while removing item" , error);
    }
  };

  const clearCart = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/cart/clear', {
        method: "DELETE",
        headers: { Authorization: token }
      });
      if (res.ok) {
        setCartItems([]);
        toast.success("Cart cleared");
      } else {
        toast.error("Failed to clear cart");
      }
    } catch (error) {
      console.error("Server error while clearing cart" , error);
    }
  };

  const checkout = () => {
    toggleSidebar();
    navigate('/checkout');
  }

  const checkUserOrders = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/orders/my', {
        headers: { Authorization: token }
      });
      const orders = await res.json();
      if (orders.length > 0) setHasPreviousOrders(true);
    } catch (error) {
      console.error("Failed to check user orders", error);
    }
  };

  useEffect(() => {
    getCart();
    checkUserOrders(); 

    const refreshCart = () => getCart();
    const refreshOnNavbarClick = () => getCart();

    // 🔔 Listen to custom events
    window.addEventListener('cartUpdated', refreshCart);
    window.addEventListener('cartShouldRefresh', refreshOnNavbarClick);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener('cartUpdated', refreshCart);
      window.removeEventListener('cartShouldRefresh', refreshOnNavbarClick);
    };
  }, [])
  

  return (
    <>
      <button className="btn btn-primary m-3 d-none" onClick={toggleSidebar} id='cartButton'>
        {isOpen ? 'Close Cart' : 'Open Cart'}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={handleOverlayClick}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.4)',
            zIndex: 1040,
          }}
        />
      )}

      <div
        className={`position-fixed top-0 end-0 h-100 bg-white border-start shadow ${isOpen ? 'd-flex' : 'd-none'}`}
        style={{
          width: '400px',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s ease-in-out',
          zIndex: 1050,
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div className="p-4 border-bottom d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-semibold">🛒 Your Cart</h5>
          <div>
            <button className="btn btn-outline-danger btn-sm me-2" onClick={clearCart}>
              Clear Cart
            </button>
            <button className="btn-close" onClick={toggleSidebar} aria-label="Close"></button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="px-4 overflow-auto" style={{ flex: 1, minHeight: 0 }}>
          {!hasPreviousOrders && (
            <div className="alert alert-success small my-2 py-2">
              🎉 For your 1st order, you've got <strong>FREE delivery</strong>! Start checkout now.
            </div>
          )}

          {cartItems.length === 0 ? (
            <p className="text-muted mt-3">Your cart is empty.</p>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className="d-flex align-items-start py-3 border-bottom">
                <img
                  src={`http://localhost:5000${item.product.image[0]}`}
                  alt={item.product?.title}
                  className="me-3 flex-shrink-0 rounded"
                  style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                />

                <div className="flex-grow-1">
                  <h6 className="mb-1">{item.product.title}</h6>
                  <div className="small text-muted">Weight: {item.selectedWeight}</div>
                  <div className="d-flex align-items-center mt-1 flex-wrap">
                    <button className="btn btn-outline-secondary btn-sm px-2 me-1" onClick={() => decrement(index)}>-</button>
                    <span className="badge bg-secondary">{item.quantity}</span>
                    <button className="btn btn-outline-secondary btn-sm px-2 ms-1" onClick={() => increment(index)}>+</button>
                    <span className="ms-3 fw-bold">Rs. {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <button className="btn btn-link text-danger p-0 small mt-1" onClick={() => removeItem(index)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer - Fixed Bottom */}
        <div className="p-4 border-top bg-white">
          <div className="d-flex justify-content-between mb-3">
            <strong>Subtotal:</strong>
            <strong>Rs. {totalPrice.toFixed(2)}</strong>
          </div>
          <button className="btn btn-outline-secondary w-100 mb-2" onClick={toggleSidebar}>
            ⬅️ Continue Shopping
          </button>
          <button className="btn btn-success w-100" disabled={cartItems.length===0} onClick={checkout}>Proceed To Checkout</button>
        </div>
      </div>
    </>
  );
};

export default AddToCart;
