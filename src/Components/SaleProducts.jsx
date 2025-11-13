import React, { useEffect, useRef, useState } from 'react';
import ProductCard from './ProductCard';

function SaleProducts() {
  const scrollRef = useRef(null);
  const [saleProducts, setSaleProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const scroll = (direction) => {
    const scrollAmount = 300;
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const fetchSaleProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products'); // ✅ Your product API
      const data = await res.json();

      // ✅ Filter only products on sale
      const saleItems = data.filter(product => product.sale?.isOnSale).slice(0, 10);

      setSaleProducts(saleItems);
      setLoading(false);
    } 
    catch (error) {
      console.error('Failed to load sale products:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSaleProducts();
  }, []);

  return (
    <div className="container my-5 position-relative">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-0">Products on Sale!</h2>
          <p className="text-muted">Save your money with these products</p>
        </div>
        <div>
          <button className="btn btn-outline-secondary me-2" onClick={() => scroll('left')}>
            &#8701;
          </button>
          <button className="btn btn-outline-secondary" onClick={() => scroll('right')}>
            &#8702;
          </button>
        </div>
      </div>

      {loading ? (
        <div>Loading sale products...</div>
      ) : saleProducts.length === 0 ? (
        <div className="text-muted">No sale products available right now.</div>
      ) : (
        <div className="d-flex overflow-auto gap-4 mb-5 p-2" ref={scrollRef} style={{ scrollBehavior: 'smooth' }}>
          {saleProducts.map((product, index) => (
            <div key={index} style={{ minWidth: '250px', flex: '0 0 auto' }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SaleProducts;
