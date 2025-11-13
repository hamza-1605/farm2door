// AccountSettings.jsx
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";


const AccountSettings = () => {
  const [settings, setSettings] = useState({
    currentPassword: "",
    newPassword: "",
    notifications: {
      orderUpdates: true,
      stockAlerts: false
    }
  });

  const [originalPreferences, setOriginalPreferences] = useState({
    orderUpdates: false,
    stockAlerts: false
  });
  
  const token = sessionStorage.getItem("token");

  const handleToggle = (field) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: !prev.notifications[field]
      }
    }));
  };

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const fetchPreferences = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/profile", {
        headers: { Authorization: token }
      });

      const data = await res.json();
      
      const loadedPrefs = data.preferences?.notifications || { orderUpdates: true, stockAlerts: true };


      setSettings((prev) => ({
        ...prev,
        notifications: loadedPrefs
      }));

      setOriginalPreferences(loadedPrefs);
    } 
    catch (error) {
      console.error("Failed to load preferences");
    }
  };

  useEffect(() => {

    fetchPreferences();
  
  }, [])
  

  // ✅ Update password handler
  const handlePasswordUpdate = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/settings/password", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: token
        },
        body: JSON.stringify({
          currentPassword: settings.currentPassword,
          newPassword: settings.newPassword
        })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success(data.message);
      
      setSettings({ ...settings, currentPassword: "", newPassword: "" });
      // Optional: reset eye icon visibility if you want
      setShowPassword({ current: false, new: false });
    } 
    catch (err) {
      toast.error(err.message || "Password update failed");
    }
  };

  // ✅ Update notification preferences handler
  const handlePreferencesUpdate = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/settings/preferences", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: token
        },
        body: JSON.stringify({
          notifications: settings.notifications
        })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setOriginalPreferences(settings.notifications);

      toast.success(data.message);
    } 
    catch (error) {
      toast.error(error.message || "Failed to update preferences");
    }
  };

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false
  });

  const preferencesChanged = JSON.stringify(settings.notifications) !== JSON.stringify(originalPreferences);

  return (
    <div className="container mt-4">

      {/* Password Change */}
      <h5>Change Password</h5>
      
      <div className="card mb-4">
        <div className="card-body">
          {/* Current Password */}
          <div className="mb-3 position-relative">
            <label className="form-label">Current Password</label>
            <input
              type={showPassword.current ? "text" : "password"}
              className="form-control"
              name="currentPassword"
              value={settings.currentPassword}
              onChange={handleChange}
            />
            <span
              onClick={() => setShowPassword(prev => ({ ...prev, current: !prev.current }))}
              style={{ cursor: "pointer", position: "absolute", top: "38px", right: "10px" }}
            >
              <i className={`bi ${showPassword.current ? "bi-eye-slash" : "bi-eye"}`}></i>
            </span>
          </div>

          {/* New Password */}
          <div className="mb-3 position-relative">
            <label className="form-label">New Password</label>
            <input
              type={showPassword.new ? "text" : "password"}
              className="form-control"
              name="newPassword"
              value={settings.newPassword}
              onChange={handleChange}
            />
            <span
              onClick={() => setShowPassword(prev => ({ ...prev, new: !prev.new }))}
              style={{ cursor: "pointer", position: "absolute", top: "38px", right: "10px" }}
            >
              <i className={`bi ${showPassword.new ? "bi-eye-slash" : "bi-eye"}`}></i>
            </span>
          </div>
<button
            className="btn btn-success"
            onClick={handlePasswordUpdate}
            disabled={!settings.currentPassword || !settings.newPassword}
          >
            Update Password
          </button>
        </div>
      </div>


      {/* Notifications */}
      <h5>Notifications</h5>

      <div className="card mb-4">
        <div className="card-body">
          <div className="form-check form-switch mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              checked={settings.notifications.orderUpdates}
              onChange={() => handleToggle("orderUpdates")}
            />
            <label className="form-check-label">Order Updates</label>
          </div>
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              checked={settings.notifications.stockAlerts}
              onChange={() => handleToggle("stockAlerts")}
            />
            <label className="form-check-label">Stock Alerts</label>
          </div>
          <button
            className="btn btn-success mt-3"
            onClick={handlePreferencesUpdate}
            disabled={!preferencesChanged}
          >
            Save Preferences
          </button>
        </div>
      </div>

      

    </div>
  );
};

export default AccountSettings;

{/* Dark Mode Preference 
      <h5>Display</h5>

      <div className="card mb-4">
        <div className="card-body">
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              id="darkModeToggle"
              checked={settings.darkMode}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  darkMode: e.target.checked,
                }))
              }
            />
            <label className="form-check-label" htmlFor="darkModeToggle">
              Enable Dark Mode
            </label>
          </div>
        </div>
      </div> */}