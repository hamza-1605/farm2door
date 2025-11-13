import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import eggs from '../assets/Categories/eggsTray.png';
import redmeat from '../assets/Categories/redmeat.png';
import shovel from '../assets/Categories/shovel.png';
import milk from '../assets/Categories/milk.png';
import leafBlower from '../assets/Categories/leafBlower.png';
import safetyKit from '../assets/Categories/safetyKit.jpg';

function Categories() {
  const navigate = useNavigate();
  const location = useLocation();

  const categories = [
    { title: 'Dairy', imageUrl: milk },
    { title: 'Produce', imageUrl: 'https://png.pngtree.com/png-vector/20240807/ourmid/pngtree-juicy-fruits-and-vitamins-natural-organic-fruits-png-image_13146415.png' },
    { title: 'Seeds', imageUrl: 'https://png.pngtree.com/png-vector/20240207/ourmid/pngtree-beautiful-gardening-seeds-png-image_11669882.png' },
    { title: 'Poultry', imageUrl: eggs },
    { title: 'Red Meat', imageUrl: redmeat },
    { title: 'Tools', imageUrl: shovel },
    { title: 'Machinery', imageUrl: leafBlower },
    { title: 'Farming Essentials', imageUrl: safetyKit },
  ];

  const params = new URLSearchParams(location.search);
  const currentCategory = params.get('category') || 'All';

  return (
    <div className="container my-5">
      <h2 className="pt-5 mb-5">Shop by Category</h2>
      <div className="row g-4 pb-5 justify-content-center">
        {categories.map((cat, i) => {
          const isActive = currentCategory === cat.title;

          return (
            <div key={i} className="col-6 col-md-4 col-lg-3 d-flex flex-column align-items-center">
              <div
                className={`rounded-card ${isActive ? 'border border-3 border-success' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/products?category=${encodeURIComponent(cat.title)}`)}
              >
                <img
                  src={cat.imageUrl}
                  className="category-img mb-2"
                  alt={cat.title}
                />
              </div>
              <h6 className={`mt-3 ${isActive ? 'text-success fw-bold' : ''}`} style={{ cursor: 'pointer' }} onClick={() => navigate(`/products?category=${encodeURIComponent(cat.title)}`)}>
                {cat.title}
              </h6>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Categories;
