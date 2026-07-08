import { motion } from "framer-motion";
import {
  FaGift,
  FaTag,
  FaArrowRight,
  FaShippingFast,
  FaPercent,
  FaClock,
} from "react-icons/fa";
import "./Offers.css";

const offers = [
  {
    id: 1,
    title: "Mega Fashion Sale",
    discount: "UP TO 60% OFF",
    description: "Trending outfits from premium brands.",
    icon: <FaPercent />,
    color: "#8B5CF6",
  },
  {
    id: 2,
    title: "Free Express Delivery",
    discount: "NO DELIVERY CHARGES",
    description: "Available on orders above ₹999.",
    icon: <FaShippingFast />,
    color: "#06B6D4",
  },
  {
    id: 3,
    title: "New User Offer",
    discount: "GET ₹500 OFF",
    description: "Use code WEARORA500 on your first order.",
    icon: <FaGift />,
    color: "#EC4899",
  },
];

function Offers() {
  return (
    <section className="offers-section">

      <motion.div
        className="offers-heading"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span>Special Deals</span>

        <h2>Today's Exclusive Offers</h2>

        <p>
          Save more with premium discounts, fast delivery,
          and exciting startup launch offers.
        </p>
      </motion.div>

      <div className="offers-grid">

        {offers.map((offer, index) => (

          <motion.div
            key={offer.id}
            className="offer-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.2,
            }}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
          >

            <div
              className="offer-icon"
              style={{
                background: offer.color,
              }}
            >
              {offer.icon}
            </div>

            <span className="offer-badge">
              <FaTag />
              Limited Time
            </span>

            <h3>{offer.title}</h3>

            <h1>{offer.discount}</h1>

            <p>{offer.description}</p>

            <button className="offer-btn">
              Claim Offer
              <FaArrowRight />
            </button>

          </motion.div>

        ))}

      </div>

      {/* Countdown Banner */}

      <motion.div
        className="flash-sale"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="flash-left">

          <div className="flash-icon">
            <FaClock />
          </div>

          <div>
            <h3>⚡ Flash Sale Ends Soon!</h3>
            <p>
              Grab your favorite fashion before the offer expires.
            </p>
          </div>

        </div>

        <div className="countdown">

          <div className="time-box">
            <h2>12</h2>
            <span>Hours</span>
          </div>

          <div className="time-box">
            <h2>45</h2>
            <span>Minutes</span>
          </div>

          <div className="time-box">
            <h2>28</h2>
            <span>Seconds</span>
          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default Offers;