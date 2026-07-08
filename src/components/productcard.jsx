import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaRegHeart,
  FaBolt,
} from "react-icons/fa";
import "./ProductCard.css";

function ProductCard({
  id,
  image,
  title,
  category,
  price,
  originalPrice,
  rating,
  reviews,
}) {
  const [liked, setLiked] = useState(false);

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("wearora-cart")) || [];

    cart.push({
      id,
      image,
      title,
      price,
      quantity: 1,
    });

    localStorage.setItem("wearora-cart", JSON.stringify(cart));

    alert(`${title} added to cart!`);
  };

  return (
    <motion.div
      className="product-card"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="discount-badge">
          {discount}% OFF
        </div>
      )}

      {/* Wishlist */}
      <button
        className="wishlist-btn"
        onClick={() => setLiked(!liked)}
      >
        {liked ? <FaHeart /> : <FaRegHeart />}
      </button>

      {/* Product Image */}
      <div className="product-image">
        <img src={image} alt={title} />
      </div>

      {/* Product Details */}
      <div className="product-info">

        <span className="category">
          {category}
        </span>

        <h3>{title}</h3>

        <div className="rating">

          <FaStar className="star" />

          <span>{rating}</span>

          <small>({reviews} Reviews)</small>

        </div>

        <div className="price-row">

          <h2>₹{price}</h2>

          {originalPrice && (
            <del>₹{originalPrice}</del>
          )}

        </div>
        <div className="product-actions">

          <motion.button
            className="cart-btn"
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            onClick={handleAddToCart}
          >
            <FaShoppingCart />
            Add to Cart
          </motion.button>

          <motion.button
            className="buy-btn"
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
          >
            <FaBolt />
            Buy Now
          </motion.button>

        </div>

      </div>
    </motion.div>
  );
}

export default ProductCard;