import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";

const ProductDetails = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const { id } = useParams();

  const [selectedImage, setSelectedImage] = useState();
  const [selectedSize, setSelectedSize] = useState();
  const [quantity, setQuantity] = useState(1);
  const weightIndex = product?.weight?.indexOf(selectedSize);
  
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isInCart, setIsInCart] = useState(false);

  const token = sessionStorage.getItem("token");

  // Move this check into a reusable function
  const checkCartStatus = (cartData, currentProductId, selectedWeight) => {
    return cartData.items.some(
      (item) => item.product === currentProductId && item.selectedWeight === selectedWeight
    );
  };


  const handleToggleCart = async () => {
    try {
      const body = {
        product: product._id,
        selectedWeight: selectedSize,
        quantity,
        price: product.price[weightIndex]  // or however you store variant price
      };

      const endpoint = isInCart
        ? "http://localhost:5000/api/cart/remove"
        : "http://localhost:5000/api/cart/add";

      const res = await fetch(endpoint, {
        method: isInCart ? "DELETE" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(
          isInCart ? { productId: product._id, selectedWeight: selectedSize } : body
        ),
      });

      if (!res.ok) 
        throw new Error("Failed to update cart");
      
      
      if (!isInCart) {
        toast.success("Added to cart!");
      } else {
        toast.error("Removed from the cart.");
      }
      window.dispatchEvent(new Event('cartUpdated'));
      setIsInCart(!isInCart);
    } 
    catch (err) {
      console.error("Cart operation failed:", err);
    }
  };

  
  const handleShare = async () => {
    const shareData = {
      title: product.title,
      text: "Check out this product on Farm2Door!",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        toast.info("Sharing Product Now!");
      } catch (err) {
        toast.error("Sharing failed.");
        console.error(err);
      }
    } else {
      // Fallback: Copy link to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast.info("Link copied to clipboard!");
      } catch (err) {
        toast.error("Failed to copy link.");
        console.error(err);
      }
    }
  };


  const handleToggleWishlist = async () => {
    const action = isWishlisted ? "remove" : "add";

    try {
      const res = await fetch("http://localhost:5000/api/users/wishlist", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ,
        },
        body: JSON.stringify({
          action,
          productId: product._id,
        }),
      });

      if (!res.ok) throw new Error("Failed to update wishlist");

      setIsWishlisted(!isWishlisted);
      if (isWishlisted) {
        toast.error("Item removed from Wishlist.")
      } else {
        toast.success("Item added to Wishlist.")
      }
    } catch (err) {
      console.error("Error updating wishlist:", err);
    }
  };

  const fetchProduct = async () => {
    try {
      // fetch productt
      const res = await fetch(`http://localhost:5000/api/products/${id}`);
      const data = await res.json();
      setProduct(data);
      setSelectedImage(data.image[0]);
      setSelectedSize(data.weight[0]);


      //  2. Fetch logged-in user
      const userRes = await fetch(`http://localhost:5000/api/users/profile`, {
        headers: {
          Authorization: token,
        },
      });
      const userData = await userRes.json();

      // 3. Check if product is in savedItems
      const exists = userData.savedItems.some(
        (item) => item._id === data._id || item === data._id // in case it's just an array of IDs
      );
      setIsWishlisted(exists);

      // checking if item is in cart
      const cartRes = await fetch(`http://localhost:5000/api/cart`, {
        headers: {
          Authorization: token,
        },
      });

      const cartData = await cartRes.json();

      // Check if item with same productId and selectedWeight exists in cart
      // 🔥 Check if current selected size is in cart
      const isInCartNow = checkCartStatus(cartData, data._id, data.weight[0]);
      setIsInCart(isInCartNow);

    } 
    catch (err) {
      console.error("Failed to load product:", err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);
  
  const checkCartOnSizeChange = async () => {
    const cartRes = await fetch(`http://localhost:5000/api/cart`, {
      headers: { Authorization: token },
    });
    const cartData = await cartRes.json();
    const isInCartNow = checkCartStatus(cartData, product._id, selectedSize);
    setIsInCart(isInCartNow);
  };

  useEffect(() => {
    if (product) {
      checkCartOnSizeChange();
    }
  }, [selectedSize, product?._id]);

  if (!product) {
    return <div className="text-center my-5">Loading...</div>;
  }

  return (
    <div className="container my-4">
      <div className="my-3 ms-3">
        <button 
          className="btn btn-outline-dark d-flex align-items-center gap-2"
          onClick={() => navigate(-1)}
        >
          <i className="bi bi-arrow-left"></i> Back
        </button>
      </div>
      <div className="row">
        <div className="col-md-6">
          <div className="border rounded p-3 mb-3 text-center bg-light">
            <img src={`http://localhost:5000${selectedImage}`} alt="Product" className="img-fluid" style={{ maxHeight: "400px" }} />
          </div>
          <div className="d-flex gap-2 justify-content-center">
            {product.image.map((img, i) => (
              <img
                key={i}
                src={`http://localhost:5000${img}`}
                alt={`Thumb ${i}`}
                onClick={() => setSelectedImage(img)}
                className={`border rounded p-1 ${selectedImage === img ? "border-success" : ""}`}
                style={{ width: "70px", height: "70px", cursor: "pointer" }}
              />
            ))}
          </div>
        </div>

        <div className="col-md-6">
          <p className="text-success fw-semibold mb-1">{product.category}</p>
          <h2>{product.title}</h2>
          <div className="d-flex align-items-center mb-2">
            <span className="text-warning me-2 fs-3">
              {"★".repeat(product.rating)}{"☆".repeat(5 - Math.floor(product.rating))}
            </span>
            <span className="text-success">({product.reviewsCount} reviews)</span>
          </div>

          {(() => {
            const basePrice = product.price[product.weight.indexOf(selectedSize)];
            const isOnSale = product.sale?.isOnSale;
            const discountPercent = product.sale?.discountPercent || 0;

            const discountedPrice = isOnSale
              ? (basePrice - (basePrice * discountPercent) / 100).toFixed(2)
              : basePrice;

            return (
              <h4>
                Rs. {discountedPrice}{" "}
                {isOnSale && (
                  <>
                    <del className="text-muted fs-6">Rs. {basePrice}</del>{" "}
                  </>
                )}
              </h4>
            );
          })()}

          <div className="my-3">
            {product.weight.map((size, i) => (
              <button
                key={i}
                onClick={() => setSelectedSize(size)}
                className={`btn btn-outline-secondary btn-sm me-2 ${selectedSize === size ? "active" : ""}`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="d-flex align-items-center mb-3">
            <button className="btn btn-outline-secondary btn-sm" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
            <span className="mx-2">{quantity}</span>
            <button className="btn btn-outline-secondary btn-sm" onClick={() => setQuantity(q => q + 1)}>+</button>
          </div>

          {/* {weightIndex !== -1 && (
            <div className={`mb-3 fw-bold ${quantity > product.stock[weightIndex] ? "text-danger" : "text-success"}`}>
              {quantity > product.stock[weightIndex] ? "Not enough stock" : "Available"}
            </div>
          )} */}


          <div className="d-flex gap-2 mb-4">
            <button
              className={`btn ${isInCart ? "btn-danger" : "btn-success"}`}
              onClick={handleToggleCart}
            >
              <i className={`bi ${isInCart ? "bi-cart-dash" : "bi-cart-plus"} me-1`}></i>
              {isInCart ? "Remove from Cart" : "Add to Cart"}
            </button>


            <button className="btn btn-light" onClick={handleToggleWishlist}>
              {isWishlisted ? (
                <i className="bi bi-heart-fill text-danger"></i> // filled heart
              ) : (
                <i className="bi bi-heart"></i> // empty heart
              )}
            </button>
          </div>


          <ul className="list-unstyled small">
            <li><strong>Product Code:</strong> {product._id}</li>
            <li><strong>Availablity: </strong> {weightIndex !== -1 && (
              <span className={`mb-3 fw-bold ${quantity > product.stock[weightIndex] ? "text-danger" : "text-success"}`}>
                {quantity > product.stock[weightIndex] ? "Not enough stock" : "Available"}
              </span>
            )}</li>
            <li><strong>Type:</strong> {product.category}</li>
            <li><strong>Shipping:</strong> 01 day only </li>
          </ul>

          <div className="mt-3">
            <button className="btn btn-outline-secondary" onClick={handleShare}>
              <i className="bi bi-share me-1"></i> Share
            </button>
          </div>
          
        </div>
      </div>

    </div>
  );
};

export default ProductDetails;
