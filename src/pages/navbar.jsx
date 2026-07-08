import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaChevronDown,
} from "react-icons/fa";

import "./navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const wishlistCount = 2;
  const cartCount = 4;

  return (

<>
<nav className="navbar">

<div className="logo-section">

<Link to="/home" className="logo-link">

<motion.img
src="/logo.png"
alt="Wearora"
className="logo"

animate={{
rotate:[0,5,-5,0],
}}

transition={{
duration:5,
repeat:Infinity
}}
/>

<motion.h2

initial={{opacity:0}}

animate={{opacity:1}}

transition={{duration:1}}

>

WEARORA

</motion.h2>

</Link>

</div>

<div className="nav-links">

<NavLink to="/home">Home</NavLink>

<NavLink to="/women">Women</NavLink>

<NavLink to="/men">Men</NavLink>

<NavLink to="/kids">Kids</NavLink>

<NavLink to="/seller">Seller</NavLink>

<NavLink to="/admin">Admin</NavLink>

</div>

<div className="search-box">

<FaSearch />

<input

type="text"

placeholder="Search fashion..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>

</div>

<div className="nav-icons">

<Link to="/wishlist" className="icon-box">

<FaHeart />

<span>{wishlistCount}</span>

</Link>

<Link to="/cart" className="icon-box">

<FaShoppingCart />

<span>{cartCount}</span>

</Link>
        <div
          className="profile-menu"
          onClick={() => setProfileOpen(!profileOpen)}
        >
          <FaUserCircle className="profile-icon" />
          <FaChevronDown className="down-icon" />

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                className="profile-dropdown"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.25 }}
              >
                <Link to="/login">Login</Link>
                <Link to="/signup">Sign Up</Link>
                <Link to="/wishlist">Wishlist</Link>
                <Link to="/cart">My Cart</Link>
                <Link to="/seller">Seller Dashboard</Link>
                <Link to="/admin">Admin Dashboard</Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>
    </nav>

    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="mobile-menu"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.35 }}
        >
          <NavLink to="/home" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/women" onClick={() => setMenuOpen(false)}>
            Women
          </NavLink>

          <NavLink to="/men" onClick={() => setMenuOpen(false)}>
            Men
          </NavLink>

          <NavLink to="/kids" onClick={() => setMenuOpen(false)}>
            Kids
          </NavLink>

          <NavLink to="/seller" onClick={() => setMenuOpen(false)}>
            Seller
          </NavLink>

          <NavLink to="/admin" onClick={() => setMenuOpen(false)}>
            Admin
          </NavLink>

          <NavLink to="/wishlist" onClick={() => setMenuOpen(false)}>
            Wishlist
          </NavLink>

          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
            Cart
          </NavLink>

          <NavLink to="/login" onClick={() => setMenuOpen(false)}>
            Login
          </NavLink>

          <NavLink to="/signup" onClick={() => setMenuOpen(false)}>
            Create Account
          </NavLink>
        </motion.div>
      )}
    </AnimatePresence>
  </>
  );
}

export default Navbar;