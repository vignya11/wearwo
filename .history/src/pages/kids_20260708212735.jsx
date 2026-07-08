import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

import "./kids.css";

const kidsProducts = [
  {
    id: 1,
    title: "Cartoon Printed T-Shirt",
    category: "Kids",
    price: 699,
    originalPrice: 999,
    rating: 4.8,
    reviews: 145,
    image: "/hero1.jpg",
  },
  {
    id: 2,
    title: "Kids Denim Jacket",
    category: "Kids",
    price: 1199,
    originalPrice: 1599,
    rating: 4.7,
    reviews: 96,
    image: "/banner.jpg",
  },
  {
    id: 3,
    title: "Rainbow Party Dress",
    category: "Kids",
    price: 999,
    originalPrice: 1499,
    rating: 4.9,
    reviews: 178,
    image: "/hero1.jpg",
  },
  {
    id: 4,
    title: "Sports Wear Set",
    category: "Kids",
    price: 899,
    originalPrice: 1299,
    rating: 4.6,
    reviews: 110,
    image: "/banner.jpg",
  },
  {
    id: 5,
    title: "Winter Hoodie",
    category: "Kids",
    price: 1099,
    originalPrice: 1499,
    rating: 4.8,
    reviews: 134,
    image: "/hero1.jpg",
  },
  {
    id: 6,
    title: "Sneakers for Kids",
    category: "Kids",
    price: 1299,
    originalPrice: 1799,
    rating: 4.7,
    reviews: 162,
    image: "/banner.jpg",
  },
];

function Kids() {
  const [filter, setFilter] = useState("All");

  const filteredProducts =
    filter === "All"
      ? kidsProducts
      : kidsProducts.filter((item) => item.category === filter);

  return (
    <div className="kids-page">
      <Navbar />

      <section className="kids-banner">
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>Kids Collection</span>

          <h1>Fun Fashion For Every Little Star</h1>

          <p>
            Bright, colorful and comfortable clothing designed
            especially for energetic kids.
          </p>
        </motion.div>
      </section>

      <section className="kids-products">

        <div className="kids-filter">

          <button
            className={filter === "All" ? "active" : ""}
            onClick={() => setFilter("All")}
          >
            All
          </button>


          <button
            className={filter === "Kids" ? "active" : ""}
            onClick={() => setFilter("Kids")}
          >
            Kids Fashion
          </button>

        </div>



        <motion.div

          className="kids-grid"

          initial={{
            opacity:0
          }}

          whileInView={{
            opacity:1
          }}

          viewport={{
            once:true
          }}

        >

          {
            filteredProducts.map((product)=>(

              <ProductCard

                key={product.id}

                {...product}

              />

            ))
          }


        </motion.div>


      </section>



      <Footer />


    </div>
  );
}


export default Kids;