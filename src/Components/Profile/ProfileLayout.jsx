// ProfileLayout.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import PersonalInfo from "./PersonalInfo";
import ShippingAddress from "./ShippingAddress";
import OrderHistory from "./OrderHistory";
import SavedItems from "./SavedItems";
import AccountSettings from "./AccountSettings";
import Support from "./SupportCommunication";

const sectionMapping = {
  "personal": { label: "Personal Info", icon: "bi-person" },
  "address": { label: "Shipping Address", icon: "bi-truck" },
  "wishlist": { label: "Saved Items", icon: "bi-bag-heart" },
  "orders": { label: "Order History", icon: "bi-clock-history" },
  "support": { label: "Support & Communication", icon: "bi-chat-left-dots" },
  "settings": { label: "Account Settings", icon: "bi-gear" }
};

const ProfileLayout = ( { setUser } ) => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const sectionKey = queryParams.get('section');

  const [activeSection, setActiveSection] = useState(sectionKey || "personal");

  useEffect(() => {
    if (sectionMapping[sectionKey]) {
      setActiveSection(sectionKey);
    }
  }, [sectionKey]);
  

  const renderSection = () => {
    switch (activeSection) {
      case "personal":
         return <PersonalInfo setUser={setUser} />;
      case "address":
        return <ShippingAddress />;
      case "orders":
        return <OrderHistory />;
      case "wishlist":
        return <SavedItems />;
      case "support":
        return <Support />;
      case "settings":
        return <AccountSettings />;
      default:
        return <PersonalInfo setUser={setUser} />;
    }
  };


  return (
    <div className="container mt-4">
      <p className="text-center fs-1">{sectionMapping[activeSection]?.label}</p>
      
      <div className="row">
        {/* Sidebar Navigation */}
        <div className="col-md-3 mb-3">
          <div className="list-group">
            {Object.entries(sectionMapping).map(([key, { label, icon }]) => (
              <button
                key={key}
                className={`list-group-item list-group-item-action ${activeSection === key ? "active" : ""}`}
                onClick={() => {
                  setActiveSection(key);
                  navigate(`/profile?section=${key}`);
                }}
              >
                <i className={`bi ${icon} me-2`}></i> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Component */}
        <div className="col-md-9">{renderSection()}</div>
      </div>
    </div>
  );
};

export default ProfileLayout;
