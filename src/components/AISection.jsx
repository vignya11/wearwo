import { motion } from "framer-motion";
import {
  FaRobot,
  FaMagic,
  FaArrowRight,
  FaTshirt,
  FaPalette,
  FaStar,
} from "react-icons/fa";
import "./AISection.css";

const suggestions = [
  {
    title: "Minimal Lavender",
    description: "Oversized Shirt + Wide Leg Jeans + White Sneakers",
    color: "#C8B6FF",
  },
  {
    title: "Street Style",
    description: "Graphic Tee + Cargo Pants + High Top Sneakers",
    color: "#A78BFA",
  },
  {
    title: "Elegant Evening",
    description: "Blazer + Slim Fit Trousers + Leather Shoes",
    color: "#DDD6FE",
  },
];

function AISection() {
  return (
    <section className="ai-section">

      {/* Decorative Background */}
      <div className="ai-bg">
        <span className="blob blob1"></span>
        <span className="blob blob2"></span>
      </div>

      <div className="ai-container">

        {/* Left Content */}
        <motion.div
          className="ai-content"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span className="ai-badge">
            <FaRobot />
            AI Fashion Assistant
          </span>

          <h2>
            Your Personal
            <span> AI Stylist </span>
          </h2>

          <p>
            Let WEARORA AI recommend outfits based on your style,
            favorite colors, season, and current fashion trends.
            Discover combinations that match your personality.
          </p>

          <div className="ai-features">

            <div>
              <FaMagic />
              Smart Recommendations
            </div>

            <div>
              <FaPalette />
              Color Matching
            </div>

            <div>
              <FaTshirt />
              Outfit Generator
            </div>

          </div>

          <button className="ai-btn">
            Try AI Stylist
            <FaArrowRight />
          </button>

        </motion.div>

        {/* Right Side */}

        <motion.div
          className="ai-cards"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {suggestions.map((item, index) => (
            <motion.div
              key={index}
              className="ai-card"
              style={{
                borderTop: `6px solid ${item.color}`,
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 0.5,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
            >
              <div className="ai-card-header">
                <h3>{item.title}</h3>

                <span>
                  <FaStar />
                  AI Pick
                </span>
              </div>

              <p>{item.description}</p>

              <button className="view-look-btn">
                View Look
              </button>
            </motion.div>
          ))}

          <motion.div
            className="ai-chat-preview"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <div className="chat-avatar">
              <FaRobot />
            </div>

            <div className="chat-message">
              <strong>WEARORA AI</strong>
              <p>
                Based on your preferences, pastel lavender and
                oversized streetwear are trending for you today.
              </p>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

export default AISection;