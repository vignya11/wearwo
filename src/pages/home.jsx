import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import AISection from "../components/AISection";
import Offers from "../components/Offers";
import Delivery from "../components/Delivery";
import Footer from "../components/Footer";

import "./home.css";


const products = [

  {
    id:1,
    title:"Lavender Oversized Hoodie",
    category:"Women",
    price:1299,
    originalPrice:1999,
    rating:4.8,
    reviews:245,
    image:"/hero1.jpg"
  },

  {
    id:2,
    title:"Premium Streetwear Jacket",
    category:"Men",
    price:1899,
    originalPrice:2499,
    rating:4.7,
    reviews:180,
    image:"/banner.jpg"
  },

  {
    id:3,
    title:"Classic Summer Dress",
    category:"Women",
    price:1499,
    originalPrice:2199,
    rating:4.9,
    reviews:320,
    image:"/hero1.jpg"
  },

  {
    id:4,
    title:"Kids Trendy Outfit",
    category:"Kids",
    price:899,
    originalPrice:1299,
    rating:4.6,
    reviews:120,
    image:"/banner.jpg"
  }

];



function Home(){


const [filteredProducts,setFilteredProducts]=useState(products);



const handleSearch=(value)=>{


if(!value){

setFilteredProducts(products);

return;

}


const result=products.filter((item)=>

item.title
.toLowerCase()
.includes(value.toLowerCase())

);


setFilteredProducts(result);


};



return (

<div className="home-page">


<Navbar />


<main>


<Hero />


<SearchBar

products={products}

onSearch={handleSearch}

/>



<Categories />



<section className="products-section">


<motion.div

className="products-heading"

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

>


<span>
Trending Collection
</span>


<h2>
Latest Fashion Picks
</h2>


<p>
Discover styles curated by WEARORA AI
for your personality.
</p>


</motion.div>


<div className="products-grid">

{
filteredProducts.map((product)=>(
    
<ProductCard

key={product.id}

{...product}

/>

))

}

</div>


</section>



<AISection />



<Offers />



<Delivery />



</main>



<Footer />


</div>

);

}
function Home(){

return(
    <div>
        <h1>Welcome to WEARORA 🛍️</h1>
    </div>
)

}

export default Home;


export default Home;
