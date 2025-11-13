// components/SearchBar.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const value = e.target.value;
    setKeyword(value);
    clearTimeout(debounceTimer);

    if (value.trim().length === 0) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    debounceTimer = setTimeout(() => {
      fetch(`/api/products?keyword=${encodeURIComponent(value.trim())}&limit=5`)
        .then((res) => res.json())
        .then((data) => {
          setResults(data);
          setShowDropdown(true);
        })
        .catch((err) => {
          console.error(err);
        });
    }, 300);
  };

  const goToProduct = (id) => {
    navigate(`/product/${id}`);
    setKeyword("");
    setResults([]);
    setShowDropdown(false);
  };

  useEffect(() => {
    if (keyword.trim() === "") {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const timer = setTimeout(() => {
      fetch(`http://localhost:5000/api/products?keyword=${encodeURIComponent(keyword.trim())}&limit=5`)
        .then((res) => res.json())
        .then((data) => {
          setResults(data);
          setShowDropdown(true);
        })
        .catch((err) => {
          console.error(err);
        });
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [keyword]);

  return (
    <div className="position-relative d-flex flex-grow-1 mx-2" id="search">
      <input
        type="text"
        className="form-control"
        placeholder="Search for products..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      {/* Search Icon */}
      <i
        className="bi bi-search position-absolute text-muted"
        style={{
          right: "15px",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "18px",
        }}
      ></i>

      {showDropdown && results.length > 0 && (
        <ul
          className="list-group position-absolute w-100 mt-5 shadow"
          style={{ zIndex: 1000, maxHeight: "250px", overflowY: "auto" }}
        >
          {results.map((product) => (
            <li
              key={product._id}
              className="list-group-item list-group-item-action d-flex align-items-center gap-2"
              style={{ cursor: "pointer" }}
              onClick={() => goToProduct(product._id)}
            >
              {product.image && product.image[0] && (
                <img
                  src={`http://localhost:5000${product.image[0]}`}
                  alt={product.title}
                  width="40"
                  height="40"
                  style={{ objectFit: "cover", borderRadius: "4px" }}
                />
              )}
              <div>
                <div className="fw-semibold">{product.title}</div>
                <div className="text-muted small">Rs {product.price[0]}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
