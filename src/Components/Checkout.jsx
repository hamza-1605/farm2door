import React, { useState, useEffect } from 'react';
import { Card, Form, Button, ListGroup, Image } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const CheckoutPage = () => {
  const token = sessionStorage.getItem('token');
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);

  const [showConfirmPopup, setShowConfirmPopup] = useState(false);

  // ✅ Fetch Addresses
  const fetchAddresses = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/users/profile', {
        headers: { Authorization: token },
      });
      const bata = await res.json();
      const data = bata.address
      setAddresses(data);

      if (data.length > 0) 
        setSelectedAddressId(data[0]._id);
    } 
    catch (err) {
      console.error('Failed to load addresses:', err);
      // toast.error('Failed to load addresses');
    }
  };

  // ✅ Fetch Cart Items
  const fetchCartItems = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/cart', {
        headers: { Authorization: token },
      });
      const data = await res.json();
      setCartItems(data.items);
    } 
    catch (err) {
      console.error('Failed to load cart items:', err);
      // toast.error('Failed to load cart items');
    }
  };

  useEffect(() => {
    fetchAddresses();
    fetchCartItems();
  }, []);


  // ✅ Totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const shippingFee = (subtotal>2000) ? 200 : 0 ;
  
  const total = (subtotal + shippingFee).toFixed(2);

  // ✅ Place Order
  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      toast.warning('Please select a delivery address.');
      return;
    }

    if (cartItems.length === 0) {
      toast.warning('Your cart is empty.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token,
        },
        body: JSON.stringify({
          address: selectedAddressId,
          paymentMethod,
          items: cartItems,
          totalPrice: total
        }),
      });

      if (!res.ok) throw new Error('Failed to place order');

      const clearRes = await fetch('http://localhost:5000/api/cart/clear', {
        method: 'DELETE',
        headers: { Authorization: token },
      });

      if (!clearRes.ok) throw new Error('Failed to clear cart');

      toast.success('Order placed successfully!');
      navigate('/');
      setCartItems([]);
    } 
    catch (err) {
      console.error('Order error: ', err);
      toast.error('Failed to place order');
    } 
    finally {
      setLoading(false);
    }
  };

  return (
    <div className='container mt-3 mb-5'>
      <div className="mb-3 ms-3">
        <button 
          className="btn btn-outline-dark d-flex align-items-center gap-2"
          onClick={() => navigate(-1)}
        >
          <i className="bi bi-arrow-left"></i> Back
        </button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between' }}>
        
        {/* LEFT SIDE */}
        <div style={{ flex: '1 1 60%', minWidth: '300px' }}>
          <h2 className="mb-3">Checkout</h2>

          {/* Address Selection */}
          <Card className="mb-4 border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom my-2">
              <i className="bi bi-geo-alt-fill me-2 text-success"></i>
              <strong>Select Delivery Address</strong>
            </Card.Header>
            <Card.Body>
              {addresses.length === 0 ? (
                <>
                  <div className="p-4 bg-light rounded text-center">
                    <i className="bi bi-exclamation-triangle-fill text-warning fs-1 mb-3"></i>
                    <h5 className="mb-3">No Saved Addresses</h5>
                    <p className="mb-4 text-muted">
                      You haven’t added a delivery address yet. Please add one in your profile to continue with the checkout process.
                    </p>
                    <Link to={'/profile?section=address'}>
                      <Button variant="success" className="fw-bold">
                        <i className="bi bi-person-lines-fill me-2"></i> Go to Address Settings
                      </Button>
                    </Link>
                  </div>
                </>
              ) : (
                addresses.map((address) => {
                  const selected = selectedAddressId === address._id;
                  return (
                    <div
                      key={address._id}
                      onClick={() => setSelectedAddressId(address._id)}
                      className={`p-3 rounded mb-3 ${selected ? 'bg-highlight border border-success' : 'bg-white border'}`}
                      style={{ cursor: 'pointer', transition: '0.3s' }}
                    >
                      <Form.Check
                        type="radio"
                        name="deliveryAddress"
                        id={`address-${address._id}`}
                        value={address._id}
                        checked={selected}
                        onChange={() => setSelectedAddressId(address._id)}
                        label={
                          <span>
                            <strong>{address.city}</strong> — {address.street}, {address.province} ({address.postalCode})
                          </span>
                        }
                      />
                    </div>
                  );
                })
              )}
            </Card.Body>
          </Card>

          {/* Payment Method */}
          <Card className="border-0 shadow-sm p-4 mb-5">
            <Card.Title className="mb-3"><i class="bi bi-wallet2"></i><span className='mx-2 fw-bold'>Payment Method</span></Card.Title>
            
            <Form>
              <Form.Check
                type="radio"
                name="payment"
                id="cod"
                value="cod"
                label="Cash on Delivery"
                onChange={(e) => setPaymentMethod(e.target.value)}
                checked={paymentMethod === 'cod'}
                className="mb-2"
              />
              <Form.Text className="text-muted d-block mb-4">
                Pay in cash when the order is delivered to your door.
              </Form.Text>
              
              <Form.Check
                type="radio"
                name="payment"
                id="stripe"
                value="stripe"
                label="Pay via Stripe (Visa, Mastercard, AMEX)"
                onChange={(e) => setPaymentMethod(e.target.value)}
                checked={paymentMethod === 'stripe'}
                className="mb-2"
                disabled
              />
              <Form.Text className="text-muted d-block mb-1">
                Secure credit/debit card payment via Stripe gateway.
              </Form.Text>
              <Form.Text className="text-danger d-block mb-4">
                Currently unavailable: Network is down.
              </Form.Text>

              <Form.Check
                type="radio"
                name="payment"
                id="easypaisa"
                value="easypaisa"
                label="Pay via EasyPaisa"
                onChange={(e) => setPaymentMethod(e.target.value)}
                checked={paymentMethod === 'easypaisa'}
                className="mb-2"
                disabled
              />
              <Form.Text className="text-muted d-block mb-1">
                You will receive a code to pay using your EasyPaisa mobile wallet.
              </Form.Text>
              <Form.Text className="text-danger d-block mb-4">
                Currently unavailable: Integration pending.
              </Form.Text>

              <Form.Check
                type="radio"
                name="payment"
                id="jazzcash"
                value="jazzcash"
                label="Pay via JazzCash"
                onChange={(e) => setPaymentMethod(e.target.value)}
                checked={paymentMethod === 'jazzcash'}
                className="mb-2"
                disabled
              />
              <Form.Text className="text-muted d-block m1-4">
                You will receive a code to pay using your JazzCash mobile wallet.
              </Form.Text>
              <Form.Text className="text-danger d-block mb-2">
                Currently unavailable: Integration pending.
              </Form.Text>

            </Form>
          </Card>
        </div>

        {/* RIGHT SIDE – Order Summary */}
        <div style={{ flex: '1 1 35%', minWidth: '300px' }}>
          <Card className="shadow-sm border-0 my-5">
            <Card.Header className="bgsuc text-white">
              <strong>🛒 Order Summary</strong>
            </Card.Header>

            <ListGroup variant="flush">
              {cartItems.map((item) => (
                <ListGroup.Item
                  key={item.product._id}
                  className="d-flex align-items-center justify-content-between py-3 border-bottom"
                >
                  <div className="d-flex align-items-center">
                    <Image
                      src={`http://localhost:5000${item.product.image[0]}`}
                      rounded
                      style={{
                        width: 50,
                        height: 50,
                        objectFit: 'cover',
                        marginRight: 12,
                        border: '1px solid #ddd',
                      }}
                    />
                    <div style={{ fontSize: '0.95rem' }}>{item.product.title} (x{item.quantity})
                      <p style={{ fontSize: '0.8rem' }}>Weight: {item.selectedWeight}</p>
                    </div>
                  </div>
                  <div style={{ fontWeight: 'bold' }}>Rs. {(item.price * item.quantity).toFixed(2)}</div>
                </ListGroup.Item>
              ))}

              <ListGroup.Item className="d-flex justify-content-between pt-3 border-top">
                <span className="text-muted">Subtotal</span>
                <span>Rs. {subtotal.toFixed(2)}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between">
                <span className="text-muted">Shipping Fee</span>
                <span>Rs. {shippingFee}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between border-top pt-3">
                <strong>Grand Total</strong>
                <strong>Rs. {total}</strong>
              </ListGroup.Item>
            </ListGroup>

            <Card.Footer className="bg-white border-0">
              <Button
                variant="success"
                className="w-100 fw-bold my-2"
                id="Checkoutbtn"
                style={{ padding: '0.75rem' }}
                disabled={ selectedAddressId===null || cartItems.length === 0 || loading}
                onClick={() => setShowConfirmPopup(true)}
              >
                <i className="bi bi-cart-check me-2"></i>{loading ? 'Placing Order...' : 'Place Order'}
              </Button>
              {(selectedAddressId === null || cartItems.length === 0) && !loading && (
                <div className="text-danger text-center">
                  {selectedAddressId === null && <div>Please select a delivery address.</div>}
                </div>
              )}
            </Card.Footer>
          </Card>
        </div>
      </div>

      {showConfirmPopup && (
        <div className="popup-overlay">
          <div className="popup-content p-4 rounded shadow">
            <h5 className="mb-3">Confirm Order Placement</h5>
            <p>Are you sure you want to place this order?</p>
            <div className="d-flex justify-content-end gap-2 mt-4">
              <Button variant="secondary" onClick={() => setShowConfirmPopup(false)}>
                Cancel
              </Button>
              <Button variant="success" onClick={() => {
                setShowConfirmPopup(false);
                handlePlaceOrder();
              }}>
                Yes, Place Order
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default CheckoutPage;
