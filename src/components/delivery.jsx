import { motion } from "framer-motion";
import {
  FaShippingFast,
  FaShieldAlt,
  FaUndoAlt,
  FaHeadset,
  FaGlobeAsia,
  FaCheckCircle,
} from "react-icons/fa";

import "./Delivery.css";

const services = [
  {
    id: 1,
    icon: <FaShippingFast />,
    title: "Free Express Delivery",
    description:
      "Enjoy free shipping on all orders above ₹999 across India.",
    color: "#8B5CF6",
  },
  {
    id: 2,
    icon: <FaShieldAlt />,
    title: "100% Secure Payments",
    description:
      "Your payments are protected with industry-standard encryption.",
    color: "#06B6D4",
  },
  {
    id: 3,
    icon: <FaUndoAlt />,
    title: "Easy Returns",
    description:
      "Hassle-free returns and exchanges within 7 days.",
    color: "#F97316",
  },
  {
    id: 4,
    icon: <FaHeadset />,
    title: "24×7 Customer Support",
    description:
      "Our fashion experts are available anytime you need help.",
    color: "#EC4899",
  },
];

function Delivery() {
  return (
    <section className="delivery-section">

      <motion.div
        className="delivery-header"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span>Why Choose WEARORA?</span>

        <h2>Premium Shopping Experience</h2>

        <p>
          We combine fashion, technology and customer satisfaction
          to create India's next-generation online shopping platform.
        </p>
      </motion.div>

      <div className="delivery-grid">

        {services.map((item, index) => (

          <motion.div
            key={item.id}
            className="delivery-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.15,
            }}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
          >

            <div
              className="delivery-icon"
              style={{
                background: item.color,
              }}
            >
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </motion.div>

        ))}

      </div>

      {/* Worldwide Banner */}

      <motion.div
        className="world-banner"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="world-left">

          <div className="world-icon">
            <FaGlobeAsia />
          </div>

          <div>
            <h3>Worldwide Delivery Available</h3>

            <p>
              WEARORA delivers premium fashion to customers across
              India and selected international locations.
            </p>
          </div>

        </div>

        <div className="world-right">

          <div>
            <FaCheckCircle />
            <span>Trusted by 50,000+ Customers</span>
          </div>

          <div>
            <FaCheckCircle />
            <span>Fast & Secure Checkout</span>
          </div>

          <div>
            <FaCheckCircle />
            <span>Premium Quality Products</span>
          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default Delivery;