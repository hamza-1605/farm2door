import React from 'react';
import { useNavigate } from 'react-router-dom';

function SecondaryNavbar() {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" id='secondNav'>
      <div className="container-fluid">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#secondaryNavbarContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center align-items-center" id="secondaryNavbarContent">
          <ul className="navbar-nav text-center">
            {['Dairy', 'Produce', 'Seeds', 'Poultry', 'Red Meat', 'Tools', 'Machinery', 'Farming Essentials'].map((cat, idx) => (
              <li className="nav-item" key={idx}>
                <button className="nav-link btn btn-link text-white" onClick={() => handleCategoryClick(cat)}>
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default SecondaryNavbar;
