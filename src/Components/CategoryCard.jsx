const CategoryCard = ({ title, imageUrl }) => {
  return (
    <div className="text-center">
      <div className="rounded-card d-flex align-items-center justify-content-center shadow-sm mx-auto hover">
        <img src={imageUrl} alt={title} className="category-img" />
      </div>
      <h6 className="mt-3 text-dark fw-semibold">{title}</h6>
    </div>
  );
};

export default CategoryCard;