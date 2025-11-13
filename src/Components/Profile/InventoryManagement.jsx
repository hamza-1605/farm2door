import React, { useEffect, useState } from "react";
import AddProductModal from '../ManageInventory/AddProductModal'
import {Button} from 'react-bootstrap'
import { toast } from 'react-toastify';

const InventoryManagement = () => {
  const [products, setProducts] = useState([]);
  const [loadingProd, setLoadingProd] = useState(true);
  const [errorProd, setErrorProd] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null); // For editing

  const [showAddModal, setShowAddModal] = useState(false);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");

      if (!response.ok) 
        throw new Error("Failed to fetch products");

      const data = await response.json();
      setProducts(data);
    } 
    catch (err) {
      setErrorProd(err.message);
    } 
    finally {
      setLoadingProd(false);
    }
  };
  
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/products/delete/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: sessionStorage.getItem("token"),
        },
      });

      if (!res.ok) 
        throw new Error("Delete failed");

      toast.success("Product deleted!");
      fetchProducts();
    } 
    catch (err) {
      alert(err.message);
      toast.error("Failed to delete product");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-2 text-success">Inventory Management</h5>
        <Button className="mb-2 btn-success" 
        onClick={() => {
          setSelectedProduct(null);
          setShowAddModal(true)
          }}>
            + Add New Product
        </Button>
        <AddProductModal
          show={showAddModal}
          handleClose={() => setShowAddModal(false)}
          existingProduct={selectedProduct}
          onProductCreated={fetchProducts}
        />
      </div>
      <div className="card-body table-responsive">
        {loadingProd ? (
          <p>Loading products...</p>
        ) : errorProd ? (
          <p className="text-danger">{errorProd}</p>
        ) : (
          <table className="table table-bordered table-hover mb-0">
            <thead className="table-success">
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Prices</th>
                <th>Weight</th>
                <th>In Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(prod => (
                <tr key={prod._id}>
                  <td>{prod.title}</td>
                  <td>{prod.category}</td>
                  <td>PKR: {prod.price?.join(", ")}</td>
                  <td>{prod.weight?.join(", ")}</td>
                  <td>{prod.stock?.reduce((acc, qty) => acc + qty, 0)}</td>
                  <td>
                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={ () => { 
                        setSelectedProduct(prod);
                        setShowAddModal(true);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDeleteProduct(prod._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* We'll add a modal for Add/Edit next */}
    </div>
  );
};

export default InventoryManagement;
