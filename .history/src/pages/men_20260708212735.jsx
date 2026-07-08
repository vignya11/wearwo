import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

import "./men.css";


const menProducts = [

{
id:1,
title:"Premium Streetwear Jacket",
category:"Men",
price:1899,
originalPrice:2499,
rating:4.7,
reviews:180,
image:"/banner.jpg"
},

{
id:2,
title:"Classic Oversized Hoodie",
category:"Men",
price:1299,
originalPrice:1899,
rating:4.8,
reviews:240,
image:"/hero1.jpg"
},

{
id:3,
title:"Luxury Formal Shirt",
category:"Men",
price:999,
originalPrice:1499,
rating:4.6,
reviews:150,
image:"/banner.jpg"
},

{
id:4,
title:"Urban Cargo Pants",
category:"Men",
price:1199,
originalPrice:1699,
rating:4.7,
reviews:200,
image:"/hero1.jpg"
},

{
id:5,
title:"Premium Sneakers",
category:"Men",
price:1599,
originalPrice:2299,
rating:4.8,
reviews:310,
image:"/banner.jpg"
},

{
id:6,
title:"Classic Denim Jacket",
category:"Men",
price:1799,
originalPrice:2599,
rating:4.9,
reviews:270,
image:"/hero1.jpg"
}

];



function Men(){


const [filter,setFilter]=useState("All");



const filteredProducts =

filter==="All"

?

menProducts

:

menProducts.filter(
(item)=>item.category===filter
);



return(

<div className="men-page">


<Navbar />



<section className="men-banner">


<motion.div

initial={{
opacity:0,
x:-70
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
Men's Collection
</span>


<h1>
Modern Style For Modern Men
</h1>


<p>
Discover premium streetwear,
formal outfits, and everyday essentials
designed for confidence.
</p>


</motion.div>


</section>

<section className="men-products">


<div className="men-filter">


<button

className={filter==="All" ? "active":""}

onClick={()=>setFilter("All")}

>

All

</button>



<button

className={filter==="Men" ? "active":""}

onClick={()=>setFilter("Men")}

>

Fashion

</button>


</div>



<motion.div

className="men-grid"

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


export default Men;