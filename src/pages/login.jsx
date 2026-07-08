import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaGoogle, FaFacebookF, FaArrowRight } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill in both fields.");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("wearoraUser") || "null");

    if (savedUser && savedUser.email === form.email) {
      alert("Login successful!");
      navigate("/home");
    } else {
      alert("No account found for this email. Please sign up first.");
    }
  };

  return (
    <div className="login-page">
      <div className="background-blobs">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.img
          src="/logo.png"
          alt="Wearora"
          className="login-logo"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        />

        <h1>Welcome Back</h1>
        <p>Sign in to your WEARORA account and continue exploring fashion.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <FaEnvelope className="icon" />
            <input
              type="email"
              placeholder="Email Address"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-box">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <motion.button
            className="login-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            Sign In
            <FaArrowRight />
          </motion.button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <div className="social-login">
          <button className="google-btn">
            <FaGoogle />
            Continue with Google
          </button>

          <button className="facebook-btn">
            <FaFacebookF />
            Continue with Facebook
          </button>
        </div>

        <div className="login-options">
          <Link to="/signup">Create account</Link>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
