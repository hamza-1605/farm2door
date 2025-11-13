import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Slider from "react-slider";
import "./rangeSlider.css";
import { useNavigate, useLocation, Link } from 'react-router-dom';


const CategoryItem = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);

  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get('category') || 'All';

  
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState("titleAZ");



  const categories = [
    "All",
    "Dairy",
    "Produce",
    "Seeds",
    "Poultry",
    "Red Meat",
    "Tools",
    "Machinery",
    "Farming Essentials",
  ];

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();

      setProducts(data);
      setDisplayedProducts(data);
      setLoading(false);
    } 
    catch (error) {
      console.error("Failed to load products:", error);
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory !== "All") {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    filtered = filtered.filter(p => {
      const min = Math.min(...p.price);
      return min >= priceRange[0] && min <= priceRange[1];
    });

    // Sorting
    switch (sortOption) {
      case "titleAZ":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "titleZA":
        filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "priceLowHigh":
        filtered.sort((a, b) => Math.min(...a.price) - Math.min(...b.price));
        break;
      case "priceHighLow":
        filtered.sort((a, b) => Math.min(...b.price) - Math.min(...a.price));
        break;
      // case "ratingHighLow":
      //   filtered.sort((a, b) => b.rating - a.rating);
      //   break;
      // case "ratingLowHigh":
      //   filtered.sort((a, b) => a.rating - b.rating);
      //   break;
    }

    setDisplayedProducts(filtered);
  };


  useEffect(() => {
    fetchProducts();
  }, []);


  useEffect(() => {
    filterProducts();
  }, [location.search, priceRange, sortOption, products]);


  
  // useEffect(() => {
  //   const params = new URLSearchParams(location.search);
  //   const categoryFromURL = params.get('category');

  //   if (categoryFromURL) {
  //     setSelectedCategory(categoryFromURL);
  //     filterProducts(categoryFromURL);
  //   } else {
  //     setSelectedCategory('All');
  //     filterProducts('All');
  //   }
  // }, [location.search]);


  return (
    <div className="container-fluid">
      {/* Breadcrumb 
      <div className="row mt-3 mx-3">
        <div className="col-12">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="#">Home</a></li>
              <li className="breadcrumb-item"><a href="#">Shop</a></li>
              <li className="breadcrumb-item active" aria-current="page">Shop Grid</li>
            </ol>
          </nav>
        </div>
      </div>
      */}

      <div className="mt-3 ms-3">
        <button 
          className="btn btn-outline-dark d-flex align-items-center gap-2"
          onClick={() => navigate(-1)}
        >
          <i className="bi bi-arrow-left"></i> Back
        </button>
      </div>

      <div className="row mt-3">
        {/* Sidebar Filters */}
        <div className="col-lg-2 col-md-3 mb-4 mx-4 container border-end border-2 border-dark">
          <h5>Categories</h5>
          <ul className="list-unstyled">
            {categories.map((cat, i) => (
              <li key={i} className="pt-2 border-bottom">
                <button
                  className={`btn btn-sm text-start w-100 text-dark ${selectedCategory === cat ? "fw-bold" : ""}`}
                  onClick={() => {
                    navigate(`${location.pathname}?category=${cat}`); 
                  }}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>

          <h6 className="mt-5">Price</h6>
          <label className="form-label">Range: Rs.{priceRange[0]} - Rs.{priceRange[1]}</label>
          <Slider
            className="custom-slider"
            min={0}
            max={5000}
            value={priceRange}
            onChange={setPriceRange}
            pearling
            minDistance={50}
            renderTrack={(props, state) => (
              <div
                {...props}
                className="track"
                style={{
                  ...props.style,
                  background: state.index === 1 ? '#198754' : '#ddd',
                  height: '5px',
                  borderRadius: '5px',
                }}
              />
            )}
            renderThumb={(props) => <div {...props} className="thumb" />}
          />
        </div>

        {/* Products Grid */}
        <div className="col-lg-9 col-md-8">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3">
            <h4 className="mb-2 mb-md-0">
              {selectedCategory === "All" ? "All Products" : selectedCategory + " Products"} 
            </h4>
            <div className="d-flex gap-2">
              <select
                className="form-select form-select-sm w-auto"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="priceLowHigh">Price: Low to High</option>
                <option value="priceHighLow">Price: High to Low</option>
                {/* <option value="ratingHighLow">Rating: High to Low</option>
                <option value="ratingLowHigh">Rating: Low to High</option> */}
                <option value="titleAZ">Title: A-Z</option>
                <option value="titleZA">Title: Z-A</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div>Loading products...</div>
          ) : displayedProducts.length === 0 ? (
            <div className="text-muted">No products found in this range/category.</div>
          ) : (
            <div className="row">
              {displayedProducts.map((product) => (
                <div className="col-xl-3 col-lg-4 col-sm-6 mb-4" key={product._id}>
                  
                    <div className="card h-100 hover">
                      <img
                        src={`http://localhost:5000${product.image[0]}`}
                        className="card-img-top"
                        alt={product.title}
                        style={{ height: "180px", objectFit: "cover" }}
                      />
                      <div className="card-body d-flex flex-column">
                        <div className="mb-2">
                          {product.sale?.isOnSale && (
                            <span className="badge bg-danger me-1">
                              {product.sale.discountPercent}% Off
                            </span>
                          )}
                        </div>
                        <h6 className="card-title mt-auto">{product.title}</h6>
                        <p className="card-text mb-1">
                          <strong>PKR {product.price[0]}</strong>
                          {product.price.length > 1 && (
                            <span className="text-muted"> & up</span>
                          )}
                        </p>
                        <div className="mb-2 text-warning fs-5">
                          {"★".repeat(Math.floor(product.rating || 4))}
                          {"☆".repeat(5 - Math.floor(product.rating || 4))}
                        </div>
                        <Link to={`/product/${product._id}`} className="text-decoration-none text-dark">
                          <button className="btn btn-success btn-sm mt-auto w-100">
                            <i class="bi bi-eye"></i> View
                          </button>
                        </Link>
                      </div>
                    </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryItem;
