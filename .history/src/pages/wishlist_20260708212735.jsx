import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

import {
  FaHeart,
  FaShoppingCart,
  FaTrash
} from "react-icons/fa";

import "./wishlist.css";


const wishlistData = [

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
title:"Kids Trendy Outfit",
category:"Kids",
price:899,
originalPrice:1299,
rating:4.6,
reviews:120,
image:"/hero1.jpg"
}

];



function Wishlist(){


const [items,setItems]=useState(wishlistData);



const removeWishlist=(id)=>{


setItems(

items.filter(
(item)=>item.id!==id
)

);


};



return(

<div className="wishlist-page">


<Navbar />



<section className="wishlist-header">


<motion.div

initial={{
opacity:0,
y:-40
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:.7
}}

>


<span>

<FaHeart />

Wishlist

</span>


<h1>
Your Favourite Styles
</h1>


<p>
Save your favourite fashion products
and shop whenever you want.
</p>


</motion.div>


</section>

<section className="wishlist-content">


{

items.length===0 ? (


<div className="empty-wishlist">


<h2>
❤️ Your Wishlist is Empty
</h2>


<p>
Explore WEARORA collections and save your favourite styles.
</p>


</div>


)

:

(


<div className="wishlist-grid">


{

items.map((product)=>(


<motion.div

key={product.id}

className="wishlist-card"

initial={{
opacity:0,
scale:.9
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:.5
}}

>


<ProductCard

{...product}

/>


<div className="wishlist-actions">


<button

className="move-cart-btn"

>

<FaShoppingCart />

Move To Cart

</button>



<button

className="delete-wish-btn"

onClick={()=>removeWishlist(product.id)}

>

<FaTrash />

</button>


</div>


</motion.div>


))


}


</div>


)


}



</section>



<Footer />


</div>

);

}


export default Wishlist;