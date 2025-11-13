import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

const provincesOfPakistan = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan"
];

const ShippingAddress = () => {
  const [shippingAddresses, setShippingAddresses] = useState([]);

  const [currentAddressIndex, setCurrentAddressIndex] = useState(null);
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [errors, setErrors] = useState({});

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  const token = sessionStorage.getItem('token');

  // Fetch user addresses on load
  const fetchUserAddresses = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/users/profile', {
        method: "GET" ,
        headers: { Authorization: token }
      });
      const data = await res.json();

      if (res.ok) {
        setShippingAddresses(data.address || []);
      } 
      else {
        toast.error(data.message || "Failed to load addresses");
      }
    } catch (err) {
      toast.error("Error fetching addresses");
    }
  };
  
  useEffect(() => {
    fetchUserAddresses();
  }, [token])
  

  const validate = () => {
    const errs = {
      street: !street.trim(),
      city: !city.trim(),
      province: !province.trim(),
      postalCode: !/^\d{5}$/.test(String(postalCode).trim()),
    };
    setErrors(errs);
    return !Object.values(errs).some(Boolean);
  };

  const saveAddress = async (updatedAddresses, action, index = null) => {
    try {
      const res = await fetch('http://localhost:5000/api/users/address', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({
          action,
          addressIndex: index,
          addressData: updatedAddresses[index],
        })
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Address updated successfully");
        setShippingAddresses(data.address);
      } 
      else {
        toast.error(data.message || "Failed to update address");
      }
    } catch (err) {
      toast.error("Server error");
    }
  };

  const handleSaveAddress = async () => {
    if (!validate()) return;

    const newAddress = { street, city, province, postalCode };

    if (currentAddressIndex !== null) {
      const updated = [...shippingAddresses];
      updated[currentAddressIndex] = newAddress;
      await saveAddress(updated, 'update', currentAddressIndex);
    } 
    else {
      const updated = [...shippingAddresses, newAddress];
      await saveAddress(updated, 'add', updated.length - 1);
    }

    resetForm();
    closeModal();
  };

  const handleEditAddress = (index) => {
    const addr = shippingAddresses[index];
    
    setStreet(addr.street);
    setCity(addr.city);
    setProvince(addr.province);
    setPostalCode(addr.postalCode);
    setCurrentAddressIndex(index);
    
    openModal(false);
  };

  const handleRemoveAddress = (index) => {
    setDeleteIndex(index);
    setShowConfirmModal(true);
  };

  const confirmRemoveAddress = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/users/address', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({
          action: 'delete',
          addressIndex: deleteIndex,
        })
      });
      const data = await res.json();
      
      if (res.ok) {
        toast.success("Address removed successfully");
        setShippingAddresses(data.address);
      } 
      else {
        toast.error(data.message || "Failed to delete address");
      }
    } 
    catch (err) {
      toast.error("Server error");
    }

    setDeleteIndex(null);
    setShowConfirmModal(false);
  };

  const resetForm = () => {
    setStreet("");
    setCity("");
    setProvince("");
    setPostalCode("");
    setErrors({});
    setCurrentAddressIndex(null);
  };

  const openModal = (isNew = true) => {
    if (isNew) resetForm();
    const modalEl = document.getElementById("addressModal");
    if (!modalEl.classList.contains("show")) {
      const modal = new window.bootstrap.Modal(modalEl);
      modal.show();
    }
  };

  const closeModal = () => {
    const modalEl = document.getElementById("addressModal");
    let modalInstance = window.bootstrap.Modal.getInstance(modalEl);
    if (!modalInstance) {
      modalInstance = new window.bootstrap.Modal(modalEl);
    }
    modalInstance.hide();

    const backdrop = document.querySelector(".modal-backdrop");
    if (backdrop) {
      backdrop.parentNode.removeChild(backdrop);
    }

    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
  };

return (
    <div className="container mt-4">
      <div className="mb-5">
        <h5>Shipping Addresses</h5>
        {shippingAddresses.length === 0 ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
            <div className="text-center p-5 border rounded bg-light shadow-sm">
              <p className="mb-3 text-muted fs-5">No addresses available.</p>
              <button className="btn btn-success" onClick={() => openModal(true)}>
                Add New Address
              </button>
            </div>
          </div>
        ) : (
          <>
            <ul className="list-group mb-3">
              {shippingAddresses.map((addr, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    {addr.street}, {addr.city}, {addr.province}, {addr.postalCode}
                  </span>
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-success me-2" onClick={() => handleEditAddress(index)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemoveAddress(index)}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <button className="btn btn-success" onClick={() => openModal(true)}>
              Add New Address
            </button>
          </>
        )}
      </div>

      {/* Add/Edit Address Modal */}
      <div className="modal fade" id="addressModal" tabIndex="-1" aria-labelledby="addressModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="addressModalLabel">
                {currentAddressIndex !== null ? "Edit Address" : "Add New Address"}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>

            <div className="modal-body">
              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label">Street/Area</label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    className={`form-control ${errors.street ? "is-invalid" : ""}`}
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label">City</label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    className={`form-control ${errors.city ? "is-invalid" : ""}`}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label">Postal Code</label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    className={`form-control ${errors.postalCode ? "is-invalid" : ""}`}
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                  />
                  {errors.postalCode && (
                    <div className="invalid-feedback">Postal code must be exactly 5 digits.</div>
                  )}
                </div>
              </div>

              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label">Province</label>
                <div className="col-sm-9">
                  <select
                    className={`form-select ${errors.province ? "is-invalid" : ""}`}
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                  >
                    <option value="" disabled>---Select a province---</option>
                    {provincesOfPakistan.map((prov, i) => (
                      <option key={i} value={prov}>{prov}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="button" className="btn btn-primary" onClick={handleSaveAddress}>
                Save
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Remove Modal */}
      {showConfirmModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Deletion</h5>
                <button type="button" className="btn-close" onClick={() => setShowConfirmModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to remove this address?</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowConfirmModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmRemoveAddress}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShippingAddress;