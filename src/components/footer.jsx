import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa6";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        {/* Newsletter */}

        <motion.div
          className="newsletter"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <div>

            <span className="news-badge">
              <FaPaperPlane />
              Stay Updated
            </span>

            <h2>Join the WEARORA Community</h2>

            <p>
              Subscribe to receive exclusive offers, new arrivals,
              fashion tips, and startup launch updates.
            </p>

          </div>

          <form className="newsletter-form">

            <input
              type="email"
              placeholder="Enter your email"
            />

            <button type="submit">
              Subscribe
              <FaArrowRight />
            </button>

          </form>

        </motion.div>

      </div>

      {/* Main Footer */}

      <div className="footer-grid">

        <div className="footer-column">

          <img
            src="/logo.png"
            alt="WEARORA"
            className="footer-logo"
          />

          <p>
            WEARORA is a modern fashion startup delivering premium
            clothing with AI-powered outfit recommendations and
            a seamless shopping experience.
          </p>

          <div className="social-icons">

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaXTwitter />
            </a>

          </div>

        </div>

        {/* Quick Links */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/women">Women</Link>

          <Link to="/men">Men</Link>

          <Link to="/kids">Kids</Link>

          <Link to="/seller">Seller</Link>

        </div>

        {/* Customer */}

        <div className="footer-column">

          <h3>Customer Care</h3>

          <Link to="/cart">Cart</Link>

          <Link to="/wishlist">Wishlist</Link>

          <a href="#">Track Order</a>

          <a href="#">Returns</a>

          <a href="#">FAQs</a>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact Us</h3>
          <div className="contact-item">

            <FaMapMarkerAlt />

            <span>
              Hyderabad, Telangana, India
            </span>

          </div>


          <div className="contact-item">

            <FaPhoneAlt />

            <span>
              +91 98765 43210
            </span>

          </div>


          <div className="contact-item">

            <FaEnvelope />

            <span>
              support@wearora.com
            </span>

          </div>


        </div>

      </div>


      {/* Bottom Footer */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} WEARORA.
          All Rights Reserved.
        </p>

        <div>

          <a href="#">
            Privacy Policy
          </a>

          <a href="#">
            Terms & Conditions
          </a>

        </div>

      </div>


    </footer>
  );
}

export default Footer;