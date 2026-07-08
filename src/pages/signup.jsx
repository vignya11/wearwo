import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaFacebookF,
  FaArrowRight,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./signup.css";

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [strength, setStrength] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    if (name === "password") {
      checkStrength(value);
    }
  };

  const checkStrength = (password) => {
    if (password.length < 6) {
      setStrength("Weak");
    } else if (
      password.match(/[A-Z]/) &&
      password.match(/[0-9]/) &&
      password.length >= 8
    ) {
      setStrength("Strong");
    } else {
      setStrength("Medium");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    localStorage.setItem("wearoraUser", JSON.stringify(form));

    alert("Account Created Successfully!");

    navigate("/login");
  };

  return (
    <div className="signup-page">
      <div className="signup-blobs">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <motion.div
        className="signup-card"
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.img
          src="/logo.png"
          alt="Wearora"
          className="signup-logo"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        />

        <h1>Create Account</h1>

        <p>
          Join WEARORA and discover premium fashion with AI-powered
          recommendations.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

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
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <div className="strength">
            Password Strength :
            <span className={strength.toLowerCase()}>{strength}</span>
          </div>

          <div className="input-box">
            <FaLock className="icon" />

            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <motion.button
            className="signup-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            Create Account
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

        <div className="login-link">
          Already have an account?
          <Link to="/login"> Login</Link>
        </div>
      </motion.div>

      <motion.div
        className="signup-image"
        initial={{ opacity: 0, x: 120 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img src="/banner.jpg" alt="Fashion" />

        <div className="overlay">
          <h2>Join WEARORA</h2>

          <p>
            Fashion isn't just clothing.
            <br />
            It's your identity.
            <br />
            Create your account and explore your style.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Signup;