import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import getCroppedImg from "./CropImage"; 
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { useEffect } from "react";
import { toast } from "react-toastify";
 

const PersonalInfo = ({ setUser }) => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    photo: null,
  });

  const [initialProfile, setInitialProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  const [imageSrc, setImageSrc] = useState(null);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [showCropper, setShowCropper] = useState(false);


  const token = sessionStorage.getItem('token');
  
  const fetchProfile = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/users/profile', {
        headers: { Authorization: token }
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'Failed to fetch profile');
        return;
      }

      setProfile({
        name: data.name,
        email: data.email,
        phone: data.phone || '',
        photo: data.profilePicture || null
      });

      setInitialProfile({
        name: data.name || "",
        email: data.email || "",
        phone: data.phone || "",
        photo: data.profilePicture || null,
      });

      setLoading(false);
    } 
    catch (error) {
      toast.error('Error fetching profile');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [token]);
  
  const isUnchanged = () => {
    return (
      profile.name === initialProfile?.name &&
      profile.email === initialProfile?.email &&
      profile.phone === initialProfile?.phone &&
      profile.photo === initialProfile?.photo
    );
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token
        },
        body: JSON.stringify({
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          profilePicture: profile.photo
        })
      });

      const data = await res.json();

      if (res.ok) {
        toast.success('Profile updated successfully!');

        // Update session storage
        const updatedUser = {
          name: profile.name,
          email: profile.email,
          isAdmin: JSON.parse(sessionStorage.getItem("user"))?.isAdmin || false
        };
        sessionStorage.setItem('user', JSON.stringify(updatedUser));

        // Update popup via state
        setUser(updatedUser);

        // ✅ Update initial profile so button disables again
        setInitialProfile({ ...profile });
      } 
      else {
        toast.error(data.message || 'Failed to update profile');
      }
    }
    catch (error) {
      toast.error('Error updating profile');
    }
  };

  const onSelectFile = (event) => {
    const file = event.target.files?.[0];
    
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result);
        setShowCropper(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const showCroppedImage = async () => {
    try {
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);

      // Upload the cropped image to server
      const uploadedImagePath = await uploadImage(croppedImage);

      if (uploadedImagePath) {
        setProfile((prev) => ({ ...prev, photo: uploadedImagePath }));
        setShowCropper(false);
      }
    } catch (e) {
      console.error(e);
    }
  };


  const uploadImage = async (base64Image) => {
    try {
      const blob = await (await fetch(base64Image)).blob(); // Convert Base64 to Blob
      const file = new File([blob], `profile-${Date.now()}.jpg`, { type: blob.type });

      const formData = new FormData();
      formData.append('profileImage', file);

      const res = await fetch('http://localhost:5000/api/upload/profile', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        toast.info('Image uploaded. Click Save to apply changes.')
        return data.imagePath; // This is the relative path like "/uploads/profile-1719223119823.jpg"
      } else {
        throw new Error(data.message || 'Image upload failed');
      }
    } catch (error) {
      console.error('Upload Error:', error);
      return null;
    }
  };

  const removeImage = () => {
    setProfile( (prev) => ( { ...prev, photo: "" } ) )
    toast.info('Photo removed! Click Save to apply changes.');
  }

  if (loading) return <p className="text-center mt-4">Loading profile...</p>;

  return (
    <div className="container mt-4">
      <div className="text-center mb-4">
        {profile.photo && profile.photo.trim() !== "" ? (
          <img
            src={`http://localhost:5000${profile.photo}`}
            alt="Profile"
            className="rounded-circle"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />
        ) : (
          <div
            className="rounded-circle bg-secondary mx-auto d-flex align-items-center justify-content-center"
            style={{ width: "120px", height: "120px" }}
          >
            <span className="text-white">Photo</span>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={onSelectFile}
          style={{ display: "none" }}
          id="upload-photo"
        />

        <div className="d-flex justify-content-center gap-2 mt-2 flex-wrap">
          <label htmlFor="upload-photo" className="btn btn-outline-primary btn-sm">
            {profile.photo ? "Change Photo" : "Upload Photo"}
          </label>

          {profile.photo && (
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={removeImage}
            >
              Remove Photo
            </button>
          )}
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-6 mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={profile.name}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={profile.email}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Phone Number</label>
          <div className="input-group">
            <span className="input-group-text">+92</span>
            <input
              type="tel"
              name="phone"
              className="form-control"
              value={profile.phone}
              onChange={(e) => {
                const digitsOnly = e.target.value.replace(/\D/g, "");
                handleChange({
                  target: { name: "phone", value: digitsOnly },
                });
              }}
              placeholder="--- -------"
              maxLength={10}
            />
          </div>
        </div>
      </div>

      <button className="btn btn-success" onClick={handleSave} disabled={isUnchanged()}>
        Save Changes
      </button>

      {/* Cropper Modal */}
      <Modal show={showCropper} onHide={() => setShowCropper(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Crop Profile Photo</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ position: "relative", height: "400px" }}>
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCropper(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={showCroppedImage}>
            OK
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PersonalInfo;
