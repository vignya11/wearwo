import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaTimes, FaFire } from "react-icons/fa";
import "./SearchBar.css";

const trendingSearches = [
  "Oversized Hoodie",
  "Summer Dress",
  "Running Shoes",
  "Cargo Pants",
  "Smart Watch",
  "Handbags",
  "Sneakers",
  "T-Shirts",
];

function SearchBar({ products = [], onSearch }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleSearch = (value) => {
    setQuery(value);

    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className="search-wrapper">

      <motion.div
        className="search-container"
        whileHover={{ scale: 1.01 }}
      >

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search fashion, brands, styles..."
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          onChange={(e) => handleSearch(e.target.value)}
        />

        {query && (
          <button
            className="clear-btn"
            onClick={() => handleSearch("")}
          >
            <FaTimes />
          </button>
        )}

      </motion.div>

      <AnimatePresence>
        {focused && (
          <motion.div
            className="search-dropdown"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
          >

            {query === "" ? (
              <>
                <h4>
                  <FaFire />
                  Trending Searches
                </h4>

                <div className="trend-list">
                  {trendingSearches.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h4>Results</h4>

                <div className="result-list">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.slice(0, 6).map((product) => (
                      <button
                        key={product.id}
                        className="result-item"
                        onClick={() => handleSearch(product.title)}
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                        />

                        <div>
                          <h5>{product.title}</h5>
                          <span>{product.category}</span>
                        </div>

                        <strong>₹{product.price}</strong>
                      </button>
                    ))
                  ) : (
                    <div className="no-results">
                      <p>No matching products found.</p>
                    </div>
                  )}
                </div>
              </>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default SearchBar;