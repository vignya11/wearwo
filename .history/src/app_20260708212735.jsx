import { BrowserRouter, Routes, Route } from "react-router-dom";

import Splash from "./pages/splash";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/home";
import Women from "./pages/women";
import Men from "./pages/men";
import Kids from "./pages/kids";
import Cart from "./pages/cart";
import Wishlist from "./pages/wishlist";
import Seller from "./pages/seller";
import Admin from "./pages/admin";

import "./app.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/home" element={<Home />} />

        <Route path="/women" element={<Women />} />
        <Route path="/men" element={<Men />} />
        <Route path="/kids" element={<Kids />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/seller" element={<Seller />} />
        <Route path="/admin" element={<Admin />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;