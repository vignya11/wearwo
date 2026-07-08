import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaFemale,
  FaMale,
  FaChild,
  FaShoePrints,
  FaGem,
  FaSpa,
} from "react-icons/fa";
import "./Categories.css";

const categories = [
  {
    id: 1,
    title: "Women",
    icon: <FaFemale />,
    color: "#D946EF",
    route: "/women",
    description: "Elegant outfits for every occasion",
  },
  {
    id: 2,
    title: "Men",
    icon: <FaMale />,
    color: "#6366F1",
    route: "/men",
    description: "Modern & premium men's fashion",
  },
  {
    id: 3,
    title: "Kids",
    icon: <FaChild />,
    color: "#F97316",
    route: "/kids",
    description: "Cute and comfortable styles",
  },
  {
    id: 4,
    title: "Footwear",
    icon: <FaShoePrints />,
    color: "#10B981",
    route: "/women",
    description: "Sneakers, heels & more",
  },
  {
    id: 5,
    title: "Accessories",
    icon: <FaGem />,
    color: "#8B5CF6",
    route: "/women",
    description: "Bags, watches & jewelry",
  },
  {
    id: 6,
    title: "Beauty",
    icon: <FaSpa />,
    color: "#EC4899",
    route: "/women",
    description: "Premium beauty collection",
  },
];

function Categories() {
  return (
    <section className="categories-section">

      <motion.div
        className="category-heading"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Shop By Category</h2>

        <p>
          Discover thousands of premium fashion products curated
          specially for your lifestyle.
        </p>
      </motion.div>

      <div className="categories-grid">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            className="category-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
          >
            <div
              className="category-icon"
              style={{
                background: category.color,
              }}
            >
              {category.icon}
            </div>

            <h3>{category.title}</h3>

            <p>{category.description}</p>

            <Link
              to={category.route}
              className="category-btn"
            >
              Explore →
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Categories;