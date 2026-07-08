import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

import "./women.css";


const womenProducts = [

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
title:"Elegant Floral Summer Dress",
category:"Women",
price:1499,
originalPrice:2199,
rating:4.9,
reviews:320,
image:"/banner.jpg"
},

{
id:3,
title:"Premium Women Handbag",
category:"Women",
price:999,
originalPrice:1599,
rating:4.7,
reviews:180,
image:"/hero1.jpg"
},

{
id:4,
title:"Classic Fashion Jacket",
category:"Women",
price:1799,
originalPrice:2499,
rating:4.6,
reviews:150,
image:"/banner.jpg"
},

{
id:5,
title:"Trendy Co-ord Set",
category:"Women",
price:1599,
originalPrice:2299,
rating:4.8,
reviews:210,
image:"/hero1.jpg"
},

{
id:6,
title:"Premium Sneakers",
category:"Women",
price:1299,
originalPrice:1899,
rating:4.7,
reviews:190,
image:"/banner.jpg"
}

];



function Women(){


const [category,setCategory]=useState("All");



const filteredProducts =

category==="All"

?

womenProducts

:

womenProducts.filter(
(item)=>item.category===category
);



return(

<div className="women-page">


<Navbar />



<section className="women-banner">


<motion.div

initial={{
opacity:0,
x:-60
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:.8
}}

>


<span>
Women's Collection
</span>


<h1>
Fashion Designed For You
</h1>


<p>
Explore elegant dresses, trendy outfits,
and premium styles curated for modern women.
</p>


</motion.div>


</section>

<section className="women-products">


<div className="women-filter">


<button
className={category==="All" ? "active":""}
onClick={()=>setCategory("All")}
>
All
</button>


<button
className={category==="Women" ? "active":""}
onClick={()=>setCategory("Women")}
>
Fashion
</button>


</div>



<motion.div

className="women-grid"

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


export default Women;