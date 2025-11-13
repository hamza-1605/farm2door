import React, { useState, useEffect, useRef } from 'react';
import './UserProfilePopup.css';
import f2d from "../assets/F2D.png";
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

const UserProfilePopup = ({ isLoggedIn, username , setUser, userImg }) => {
  const iconRef = useRef(null);
  const popupRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  const togglePopup = () => {
    if (!isLoggedIn) {
      window.location.href = '/signup';
      return;
    }
    setIsOpen((prev) => !prev);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    
    // ✅ Immediately update React state
    setUser(null);
    setIsOpen(false);
    toast.success('You have been logged out!');
  }

  useEffect( () => {
    let timeoutId;

    const handleClickOutside = (event) => {
      if (
        popupRef.current &&
          !popupRef.current.contains(event.target) &&
        iconRef.current &&
          !iconRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      // ✅ Delay the listener attachment by one tick
      timeoutId = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside);
      }, 0);
    }

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const menuItems = [
    { label: 'Personal Info', icon: 'bi-person', key: 'personal' },
    { label: 'Shipping Address', icon: 'bi-truck', key: 'address' },
    { label: 'Saved Items', icon: 'bi-bag-heart', key: 'wishlist' },
    { label: 'Order History', icon: 'bi-clock-history', key: 'orders' },
    { label: 'Support and Feedback', icon: 'bi-chat-left-dots', key: 'support' },
    { label: 'Account Settings', icon: 'bi-gear', key: 'settings' },
  ];

  return (
    <div className="position-relative">
      <img
        ref={iconRef}
        src={userImg ? `http://localhost:5000${userImg}` : f2d}
        alt="User Icon"
        onClick={togglePopup}
        className="rounded-circle border border-dark d-none"
        id="popUpProfileButton"
      />


      {isOpen && (
        <div
          className="profile-popup bg-white border border-dark p-3 rounded-4 shadow position-absolute mt-2 show"
          style={{ width: '280px', zIndex: 9999, right: '33px', top: '-17px' }}
          ref={popupRef}
        >
          <div className="text-center">
            <img
              src={userImg ? `http://localhost:5000${userImg}` : f2d}
              alt="Profile"
              className="rounded-circle mb-2"
              style={{ width: '80px', height: '80px' }}
            />
            <h5 className="fw-bold">Welcome, {username}!</h5>
            <hr className="my-2" style={{ border: "1px solid", borderRadius: '10px' }} />
          </div>

          <ul className="list-unstyled">
            {menuItems.map((item, idx) => (
              <li key={idx} className="py-1 border-bottom">
                <Link
                  to={`/profile?section=${item.key}`}
                  className="text-dark text-decoration-none d-block px-2"
                  id="listInProfile"
                  onClick={() => setIsOpen(false)} // Close popup on click
                >
                  <i className={`bi ${item.icon} me-2`}></i> {item.label}
                </Link>
              </li>
            ))}
            
            <li className="mt-3">
              <button
                onClick={handleLogout}
                className="btn btn-outline-success w-100 d-flex align-items-center justify-content-center"
              >
                <i className="bi bi-box-arrow-right me-2"></i> Log Out
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserProfilePopup;
