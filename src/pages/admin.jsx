import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  FaUserShield,
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaChartLine,
  FaTrash,
  FaEdit
} from "react-icons/fa";

import "./admin.css";


const users = [

{
id:1,
name:"Ananya Sharma",
email:"ananya@gmail.com",
role:"Customer"
},

{
id:2,
name:"Rahul Kumar",
email:"rahul@gmail.com",
role:"Seller"
},

{
id:3,
name:"Priya Singh",
email:"priya@gmail.com",
role:"Customer"
}

];



const products=[

{
id:1,
name:"Lavender Hoodie",
category:"Women",
price:1299
},

{
id:2,
name:"Streetwear Jacket",
category:"Men",
price:1899
},

{
id:3,
name:"Kids Fashion Set",
category:"Kids",
price:899
}

];



function Admin(){



return(

<div className="admin-page">


<Navbar />



<section className="admin-header">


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

<FaUserShield />

Admin Panel

</span>



<h1>
WEARORA Control Center
</h1>


<p>
Manage users, products, orders and business analytics.
</p>



</motion.div>


</section>

<section className="admin-dashboard">



<div className="admin-stats">



<motion.div

className="admin-card"

whileHover={{
scale:1.05
}}

>

<FaUsers />

<div>

<h2>
25,000+
</h2>

<p>
Total Users
</p>

</div>

</motion.div>




<motion.div

className="admin-card"

whileHover={{
scale:1.05
}}

>

<FaBox />

<div>

<h2>
4,500
</h2>

<p>
Products
</p>

</div>

</motion.div>




<motion.div

className="admin-card"

whileHover={{
scale:1.05
}}

>

<FaShoppingCart />

<div>

<h2>
18,000
</h2>

<p>
Orders
</p>

</div>

</motion.div>




<motion.div

className="admin-card"

whileHover={{
scale:1.05
}}

>

<FaChartLine />

<div>

<h2>
+42%
</h2>

<p>
Growth
</p>

</div>

</motion.div>



</div>





{/* USER MANAGEMENT */}



<div className="admin-section">


<h2>
User Management
</h2>



<div className="admin-table">


<div className="admin-table-head">

<span>Name</span>

<span>Email</span>

<span>Role</span>

<span>Actions</span>

</div>



{

users.map((user)=>(


<motion.div

key={user.id}

className="admin-row"

initial={{
opacity:0
}}

animate={{
opacity:1
}}

>


<span>
{user.name}
</span>


<span>
{user.email}
</span>


<span>
{user.role}
</span>



<div className="actions">


<button>
<FaEdit />
</button>


<button>
<FaTrash />
</button>


</div>


</motion.div>


))


}



</div>


</div>





{/* PRODUCT MANAGEMENT */}



<div className="admin-section">


<h2>
Product Management
</h2>



<div className="admin-table">


<div className="admin-table-head">

<span>Product</span>

<span>Category</span>

<span>Price</span>

<span>Actions</span>

</div>



{

products.map((product)=>(


<motion.div

key={product.id}

className="admin-row"

>


<span>
{product.name}
</span>


<span>
{product.category}
</span>


<span>
₹{product.price}
</span>



<div className="actions">


<button>
<FaEdit />
</button>


<button>
<FaTrash />
</button>


</div>


</motion.div>


))


}



</div>


</div>



</section>



<Footer />


</div>

);

}


export default Admin;