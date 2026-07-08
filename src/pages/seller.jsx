import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  FaBoxOpen,
  FaChartLine,
  FaRupeeSign,
  FaPlus,
  FaStore,
  FaUsers
} from "react-icons/fa";

import "./seller.css";


const sellerProducts = [

{
id:1,
name:"Lavender Hoodie",
price:1299,
stock:45,
sales:120
},

{
id:2,
name:"Premium Jacket",
price:1899,
stock:30,
sales:90
},

{
id:3,
name:"Kids Fashion Set",
price:899,
stock:60,
sales:150
}

];



function Seller(){


const [products,setProducts]=useState(sellerProducts);



const addProduct=()=>{


const newProduct={

id:products.length+1,

name:"New Fashion Product",

price:999,

stock:20,

sales:0

};


setProducts([

...products,

newProduct

]);


};



return(

<div className="seller-page">


<Navbar />



<section className="seller-header">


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
<FaStore />
Seller Dashboard
</span>


<h1>
Grow Your Fashion Business
</h1>


<p>
Manage products, track sales and increase your revenue with WEARORA.
</p>


</motion.div>


</section>

<section className="seller-dashboard">


<div className="seller-stats">


<motion.div

className="stat-card"

whileHover={{
scale:1.05
}}

>

<FaRupeeSign />

<div>

<h2>
₹1,25,000
</h2>

<p>
Total Revenue
</p>

</div>

</motion.div>




<motion.div

className="stat-card"

whileHover={{
scale:1.05
}}

>

<FaBoxOpen />

<div>

<h2>
320
</h2>

<p>
Orders Completed
</p>

</div>

</motion.div>




<motion.div

className="stat-card"

whileHover={{
scale:1.05
}}

>

<FaUsers />

<div>

<h2>
5600
</h2>

<p>
Customers
</p>

</div>

</motion.div>




<motion.div

className="stat-card"

whileHover={{
scale:1.05
}}

>

<FaChartLine />

<div>

<h2>
+35%
</h2>

<p>
Growth
</p>

</div>

</motion.div>



</div>





<div className="seller-products">


<div className="seller-title">


<h2>
Product Management
</h2>


<button

onClick={addProduct}

>

<FaPlus />

Add Product

</button>


</div>





<div className="product-table">


<div className="table-head">

<span>
Product
</span>

<span>
Price
</span>

<span>
Stock
</span>

<span>
Sales
</span>

</div>



{

products.map((product)=>(


<motion.div

key={product.id}

className="table-row"

initial={{
opacity:0
}}

animate={{
opacity:1
}}

>


<span>
{product.name}
</span>


<span>
₹{product.price}
</span>


<span>
{product.stock}
</span>


<span>
{product.sales}
</span>


</motion.div>


))

}



</div>



</div>





<div className="analytics-box">


<h2>
Sales Analytics
</h2>


<div className="chart-placeholder">


<div></div>

<div></div>

<div></div>

<div></div>


</div>


</div>



</section>



<Footer />


</div>

);

}


export default Seller;