import React, { useState, useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { toast } from 'react-toastify';


const AddProductModal = ({  show, handleClose, onProductCreated, existingProduct  }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Dairy");

  const [weights, setWeights] = useState([""]);
  const [prices, setPrices] = useState([""]);
  const [stocks, setStocks] = useState([""]);

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const [sale, setSale] = useState({ isOnSale: false, discountPercent: null });

  const token = sessionStorage.getItem("token") ;

  const addVariantRow = () => {
    setWeights([...weights, ""]);
    setPrices([...prices, ""]);
    setStocks([...stocks, ""]);
  };

  const removeVariantRow = (index) => {
    setWeights(weights.filter((_, i) => i !== index));
    setPrices(prices.filter((_, i) => i !== index));
    setStocks(stocks.filter((_, i) => i !== index));
  };

  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const newPreviews = selectedFiles.map( (file) => URL.createObjectURL(file) );
    
    setImages( (prev) => [...prev, ...selectedFiles] );
    setImagePreviews( (prev) => [...prev, ...newPreviews] );
  };

  const removeImage = (index) => {
    setImagePreviews( (prev) => prev.filter((_, i) => i !== index) );
    setImages( (prev) => prev.filter((_, i) => i !== index) );
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if( !validateProductForm() ) return;
    try {
      let uploadedImagePaths = [];

      if (images.length > 0) {
        const formData = new FormData();
        images.forEach(img => formData.append("images", img));
        const uploadRes = await fetch("http://localhost:5000/api/upload/product", {
          method: "POST",
          body: formData,
        });
        const uploadData = await uploadRes.json();
        uploadedImagePaths = uploadData.images;
      }

      const finalImageArray = [
        ...imagePreviews.filter((img) => typeof img === "string"), // keep existing
        ...uploadedImagePaths // add new
      ];

      if (finalImageArray.length === 0) {
        return alert("Please upload at least one image.");
      }

      const productPayload = {
        title,
        description,
        category,
        image: finalImageArray,
        weight: weights,
        price: prices.map(Number),
        stock: stocks.map(Number),
        sale,
      };

      const url = existingProduct
        ? `http://localhost:5000/api/products/update/${existingProduct._id}`
        : "http://localhost:5000/api/products/create";

      const method = existingProduct ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(productPayload),
      });

      if (!response.ok) 
        throw new Error("Product operation failed");

      const data = await response.json();
      onProductCreated(data);
      
      if(method==="POST"){
        toast.success("Product added successfully!");
      }
      else{
        toast.success("Product updated successfully!");
      }

      handleClose();
    } 
    catch (err) {
      alert(err.message);
    }
  };

  
  // Update variant
  const handleFieldChange = (setter, index, value) => {
    setter((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  // Form Validation
  const validateProductForm = () => {
    if (!title.trim() || !description.trim()) {
      alert("Title and Description are required.");
      return false;
    }

    if (weights.some(w => !w.trim()) || prices.some(p => !p) || stocks.some(s => !s)) {
      alert("All variant fields must be filled.");
      return false;
    }

    const existingImages = imagePreviews.filter((img) => typeof img === "string");
    const newlySelected = images;

    if (existingImages.length + newlySelected.length === 0) {
      alert("Please upload at least one product image.");
      return false;
    }

    if (sale.isOnSale && (!sale.discountPercent || sale.discountPercent < 1)) {
      alert("Please enter a valid discount percent.");
      return false;
    }

    return true;
  };


  useEffect( () => {
    if (existingProduct) {
      setTitle(existingProduct.title || "");
      setDescription(existingProduct.description || "");
      setCategory(existingProduct.category || "Dairy");
      setWeights(existingProduct.weight || [""]);
      setPrices(existingProduct.price?.map(String) || [""]);
      setStocks(existingProduct.stock?.map(String) || [""]);
      setSale(existingProduct.sale || { isOnSale: false, discountPercent: null });
      setImagePreviews(existingProduct.image || []); // <--- For existing image URLs
      setImages([]); // Clear uploaded files
    } else {
      // If it's a fresh "Add Product" form, reset everything
      setTitle("");
      setDescription("");
      setCategory("Dairy");
      setWeights([""]);
      setPrices([""]);
      setStocks([""]);
      setImages([]);
      setImagePreviews([]);
      setSale({ isOnSale: false, discountPercent: null });
    }
  }, [existingProduct, show]);
  
  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Add New Product</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          {/* Title */}
          <Form.Group>
            <Form.Label>Title</Form.Label>
            <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} />
          </Form.Group>

          {/* Description */}
          <Form.Group className="mt-2">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
          </Form.Group>

          {/* Category */}
          <Form.Group className="mt-2">
            <Form.Label>Category</Form.Label>
            <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Dairy</option>
              <option>Produce</option>
              <option>Seeds</option>
              <option>Poultry</option>
              <option>Red Meat</option>
              <option>Tools</option>
              <option>Machinery</option>
              <option>Farming Essentials</option>
            </Form.Select>
          </Form.Group>

          <hr />
          {/* Variants */}
          <h6>Variants</h6>
          {weights.map((_, index) => (
            <Row key={index} className="mb-2">
              <Col>
                <Form.Control
                  placeholder="Weight (e.g. 1kg)"
                  value={weights[index]}
                  onChange={(e) => handleFieldChange(setWeights, index, e.target.value)}
                />
              </Col>
              <Col>
                <Form.Control
                  type="number"
                  placeholder="Price (e.g. 500)"
                  value={prices[index]}
                  onChange={(e) => handleFieldChange(setPrices, index, e.target.value)}
                />
              </Col>
              <Col>
                <Form.Control
                  type="number"
                  placeholder="Stock (e.g. 1000)"
                  value={stocks[index]}
                  onChange={(e) => handleFieldChange(setStocks, index, e.target.value)}
                />
              </Col>
              <Col xs="auto">
                {index > 0 && (
                  <Button variant="outline-danger" size="sm" onClick={() => removeVariantRow(index)}>×</Button>
                )}
              </Col>
            </Row>
          ))}
          <Button variant="outline-primary" size="sm" onClick={addVariantRow}>+ Add Variant</Button>

          {/* Upload Images */}
          <Form.Group className="mt-3">
            <Form.Label>Upload Images</Form.Label>
            <Form.Control type="file" multiple accept="image/*" onChange={handleImageChange} />
          </Form.Group>

          {imagePreviews.map((src, i) => (
            <div
              key={i}
              style={{ position: "relative", display: "inline-block", width: "80px", height: "80px" , margin: "10px"}}
            >
              <img
                src={typeof src === "string" ? `http://localhost:5000${src}` : URL.createObjectURL(src)}
                alt={`preview-${i}`}
                className="rounded border"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <button
                type="button"
                onClick={() => removeImage(i)}
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-6px",
                  background: "black",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>
          ))}


          <hr />
          <Form.Check
            type="checkbox"
            label="Sale?"
            checked={sale.isOnSale}
            onChange={(e) => setSale({ ...sale, isOnSale: e.target.checked })}
          />
          {sale.isOnSale && (
            <Form.Control
              className="mt-2"
              type="number"
              placeholder="Discount %"
              value={sale.discountPercent}
              onChange={(e) => setSale({ ...sale, discountPercent: e.target.value })}
            />
          )}
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
        <Button variant="success" onClick={handleSubmit}>
          {existingProduct ? "Update Product" : "Add Product"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AddProductModal;
