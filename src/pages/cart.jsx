import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaShoppingBag,
  FaTag,
  FaTruck,
} from "react-icons/fa";

import "./cart.css";


const initialCart = [

{
id:1,
title:"Lavender Oversized Hoodie",
price:1299,
quantity:1,
image:"/hero1.jpg"
},

{
id:2,
title:"Premium Streetwear Jacket",
price:1899,
quantity:1,
image:"/banner.jpg"
}

];



function Cart(){


const [cartItems,setCartItems]=useState(initialCart);



const increaseQuantity=(id)=>{


setCartItems(

cartItems.map((item)=>

item.id===id

?

{
...item,
quantity:item.quantity+1
}

:

item

)

);


};



const decreaseQuantity=(id)=>{


setCartItems(

cartItems.map((item)=>

item.id===id && item.quantity>1

?

{
...item,
quantity:item.quantity-1
}

:

item

)

);


};



const removeItem=(id)=>{


setCartItems(

cartItems.filter(
(item)=>item.id!==id
)

);


};



const subtotal = cartItems.reduce(

(total,item)=>

total+(item.price*item.quantity),

0

);



return(

<div className="cart-page">


<Navbar />



<section className="cart-header">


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
<FaShoppingBag />
Shopping Cart
</span>


<h1>
Your Fashion Bag
</h1>


<p>
Review your selected items and complete your purchase.
</p>


</motion.div>


</section>

<section className="cart-content">


<div className="cart-items">


{
cartItems.length === 0 ? (

<div className="empty-cart">

<h2>
Your cart is empty 🛒
</h2>

<p>
Start shopping and add your favorite fashion items.
</p>

</div>

)

:

cartItems.map((item)=>(


<motion.div

key={item.id}

className="cart-card"

initial={{
opacity:0,
x:-50
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:.5
}}

>


<img

src={item.image}

alt={item.title}

/>


<div className="cart-info">


<h3>
{item.title}
</h3>


<h4>
₹{item.price}
</h4>



<div className="quantity-box">


<button

onClick={()=>
decreaseQuantity(item.id)
}

>

<FaMinus />

</button>


<span>
{item.quantity}
</span>


<button

onClick={()=>
increaseQuantity(item.id)
}

>

<FaPlus />

</button>


</div>



</div>


<button

className="remove-btn"

onClick={()=>
removeItem(item.id)
}

>

<FaTrash />

</button>


</motion.div>


))

}


</div>



{/* Order Summary */}



<div className="order-summary">


<h2>
Order Summary
</h2>



<div className="summary-row">

<span>
Subtotal
</span>

<strong>
₹{subtotal}
</strong>

</div>



<div className="summary-row">

<span>
Delivery
</span>

<strong>
FREE
</strong>

</div>



<div className="coupon-box">


<FaTag />


<input

type="text"

placeholder="Enter coupon code"

/>


<button>
Apply
</button>


</div>




<div className="total-row">


<span>
Total
</span>


<h2>
₹{subtotal}
</h2>


</div>




<button className="checkout-btn">

<FaTruck />

Proceed To Checkout

</button>



</div>



</section>



<Footer />


</div>

);

}


export default Cart;