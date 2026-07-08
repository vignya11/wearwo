import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaStar,
  FaShippingFast,
  FaShieldAlt,
  FaLeaf,
} from "react-icons/fa";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      {/* Animated Background */}
      <div className="hero-bg">
        <span className="circle circle1"></span>
        <span className="circle circle2"></span>
        <span className="circle circle3"></span>
      </div>

      <div className="hero-container">

        {/* Left Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <motion.span
            className="hero-tag"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            ✨ India's Fast Growing Fashion Startup
          </motion.span>

          <h1>
            Wear Your
            <span> Dream Style </span>
            Every Day
          </h1>

          <p>
            Discover premium fashion collections for Men, Women and Kids.
            Experience AI-powered outfit recommendations with premium quality,
            secure shopping and lightning-fast delivery.
          </p>

          <div className="hero-buttons">

            <Link to="/women" className="primary-btn">
              Shop Now
              <FaArrowRight />
            </Link>

            <Link to="/men" className="secondary-btn">
              Explore Collection
            </Link>

          </div>

          <div className="hero-features">

            <div>
              <FaShippingFast />
              <span>Free Delivery</span>
            </div>

            <div>
              <FaShieldAlt />
              <span>Secure Payment</span>
            </div>

            <div>
              <FaLeaf />
              <span>Eco Friendly</span>
            </div>

          </div>

        </motion.div>

        {/* Right Image */}

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <img src="/hero1.jpg" alt="Fashion Model" />

          <motion.div
            className="floating-card rating-card"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <FaStar className="star" />
            <div>
              <h4>4.9 Rating</h4>
              <p>50K+ Happy Customers</p>
            </div>
          </motion.div>
          <motion.div
            className="floating-card discount-card"
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <h3>🔥 Flat 50% OFF</h3>
            <p>New Arrival Collection</p>
          </motion.div>

        </motion.div>

      </div>

      {/* Statistics */}

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .5 }}
      >

        <div className="stat-card">
          <h2>50K+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="stat-card">
          <h2>12K+</h2>
          <p>Premium Products</p>
        </div>

        <div className="stat-card">
          <h2>500+</h2>
          <p>Fashion Brands</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>

      </motion.div>

    </section>
  );
}

export default Hero;