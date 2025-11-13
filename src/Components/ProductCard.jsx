import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const {image,   title,    category,    rating   } = product;

  return (
    <div className="card h-100 border rounded-3 p-2 product-card">
      <div className="position-relative">
        {product.isSale && (
          <span className="badge bg-danger position-absolute top-0 start-0 m-2">Sale</span>
        )}
        <span className="badge bg-success position-absolute top-0 end-0 m-2">{product.sale.discountPercent}%</span>
        <img src={`http://localhost:5000${image[0]}`} className="card-img-top p-3" alt={title} style={{ height: '150px', objectFit: 'contain' }} />
      </div>
      <div className="card-body text-center">
        <small className="text-muted">{category}</small>
        <h6 className="mt-2">{title}</h6>
        <div className="text-warning mb-1 fs-5">
          {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))} 
          <span className="text-muted ms-1 fs-6">({rating})</span>
        </div>
        <div className="mb-2">
          <span className="fw-bold">
            Rs.{(product.price[0] - (product.price[0] * product.sale.discountPercent / 100)).toFixed(2)}
          </span>
          <del className="text-muted ms-2">Rs.{product.price[0]}</del>
        </div>
        <Link to={`/product/${product._id}`} className="btn btn-success btn-sm w-100">
          View
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
