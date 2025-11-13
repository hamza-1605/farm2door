import React , {useState, useEffect, useRef} from 'react'
import { Link } from 'react-router-dom';
import Login from './Login'
import UserProfilePopup from './UserProfilePopup';
import AddToCart from './AddToCart';
import f2dMain from '../assets/f2dMain.jpg'
import SearchBar from './SearchBar';

function Navbar( {setUser} ) {
  // ------------- For Notifications --------------
  const [messages, setMessages] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const bellRef = useRef(null);
  const dropdownRef = useRef(null);
  const unreadExists = messages.some( (msg) => msg.unread );

  const token = sessionStorage.getItem("token") ;
  const user = JSON.parse(sessionStorage.getItem("user"));


  const fetchNotifications = async () => {
    if(!token) return;

    try {
      const res = await fetch('http://localhost:5000/api/notifications/my', {
        headers: {
          Authorization: token,
        },
      });
      const data = await res.json();
      
      if (Array.isArray(data)) {
        setMessages(data);
      } else {
        console.error("Expected an array but got:", data);
        setMessages([]); // fallback to prevent breaking UI
      }
    } 
    catch (err) {
      console.error('Failed to fetch notifications:', err);
    }
  };


  const markAllAsRead = async () => {
    if(!token) return;

    try {
      await fetch('http://localhost:5000/api/notifications/mark-as-read', {
        method: 'PATCH',
        headers: { Authorization: token },
      });
      setMessages((prev) => prev.map((msg) => ({ ...msg, unread: false })));
    } 
    catch (err) {
      console.error('Error marking all as read:', err);
    }
  };

  useEffect(() => {
    if(token){
      fetchNotifications();
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !bellRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
        markAllAsRead();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  
  const clearAll = () => {
    setMessages([]);
  };

  // --------------- For Profile Bell and Cart ---------------------
  const clickLogin = () => {
    if (token && user) {
      document.getElementById('popUpProfileButton').click();
    } else {
      document.getElementById('signUp').click();
    }
  };
  
  const clickCart = () => {
    if (token && user) {
      window.dispatchEvent(new Event('cartShouldRefresh'));
      document.getElementById('cartButton').click();
    } else {
      document.getElementById('signUp').click();
    }
  };
  
  const clickBell = () => {
    if (! (token && user) ) {
      document.getElementById('signUp').click();
      return;
    }
    setDropdownOpen((prev) => {
      if (prev) markAllAsRead();
      return !prev;
    });
  };

  return (
    <>
      {/* Primary Navbar */}
     <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom py-2">
      <div className="container-fluid">

        {/* Toggler for small screens */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#topNavbarContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="topNavbarContent">
          <div className="d-flex justify-content-evenly align-items-center w-100 flex-wrap gap-3">
            
            {/* Farm2Door Brand */}
            <div className="d-flex align-items-center">
              <Link className="navbar-brand" to="/">
                <img src={f2dMain} alt="f2d-Main-Logo" width="100" height="63" />
              </Link>
            </div>

            {/* Search Bar */}
            <SearchBar />
            {/* <form className="d-flex flex-grow-1 mx-3" role="search" id="search">
              <input
                className="form-control"
                type="search"
                placeholder="Search for products"
                aria-label="Search"
              />
                <i className="bi bi-search" id='magnifier'></i>
            </form> */}


            {/* Icons */}
            <div className="d-flex align-items-center gap-3">

            {/* Notification Bell */}
                <div className="position-relative">
                  <button
                    className="text-dark btn"
                    onClick={ clickBell }
                    ref={bellRef}
                  >
                    <i className="bi bi-bell fs-4"></i>
                    {unreadExists && (
                      <span
                        className="position-absolute translate-middle badge rounded-pill bg-danger"
                        style={{ width: '13px', height: '13px', padding: 0 , top: 5 }}
                      >
                        &nbsp;
                      </span>
                    )}
                  </button>
                </div>
                
                {/* Notifications Dropdown */}
                {dropdownOpen && (
                  <div
                    className="dropdown-menu show p-3 shadow"
                    ref={dropdownRef}
                    style={{
                      width: '300px',
                      position: 'absolute',
                      top: '90%',
                      right: "10%",
                      zIndex: 1050,
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <strong>Messages</strong>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={clearAll}
                      >
                        Clear Notifications
                      </button>
                    </div>

                      <ul className="list-unstyled mb-2">
                      {[...messages].reverse().slice(0, 5).map((msg, idx) => (
                        <li key={idx} className="d-flex align-items-start mb-2">
                          {msg.unread && (
                            <span
                              className="me-2 mt-1 bg-danger rounded-circle d-inline-block"
                              style={{ width: '14px', height: '14px' }}
                            ></span>
                          )}
                          <div>
                            <div className="fw-bold">{msg.sender || 'Farm2Door'}</div>
                            <small>{msg.message}</small>
                          </div>
                        </li>
                      ))}
                      {messages.length === 0 && (
                        <small className="text-muted">No messages</small>
                      )}
                    </ul>

                    <div className="text-end">
                      <Link
                        to="/profile/communication"
                        className="btn btn-link btn-sm p-0 text-decoration-none"
                      >
                        View All Notifications
                        {messages.length > 5 &&
                          messages.some((msg, idx) => idx >= 5 && msg.unread) && (
                            <span
                              className="ms-1 bg-danger rounded-circle d-inline-block"
                              style={{ width: '8px', height: '8px' }}
                            ></span>
                          )}
                      </Link>
                    </div>
                  </div>
                )}

                {/* 👤 Profile Icon */}
                <div>
                  <button className="text-dark btn" onClick={clickLogin}>
                    <i className="bi bi-person fs-3"></i>
                  </button>
                </div>
                
                {/* 🛒 Cart Icon */}
                <div>
                  <button className="text-dark btn" onClick={clickCart} >
                    <i className="bi bi-cart fs-4"></i>
                  </button>
                </div>

            </div>
            
            {/* 🛠 Admin Dashboard Icon */}
            {user?.isAdmin && (
              <div className='mx-3'>
                <Link to="/admin/dashboard" className="text-dark nav-link p-0">
                  <i className="bi bi-menu-button-wide fs-4"></i>
                </Link>
              </div>
            )}


            
          </div>
        </div>
      </div>
     </nav>
    
      {/* If user is logged in, then this appears */}
      <UserProfilePopup isLoggedIn={token} username={user?.name} userImg={user?.profilePicture} setUser={setUser} />
      
      <Login setUser={setUser} />

      <AddToCart />
    </>
  );
}

export default Navbar;
