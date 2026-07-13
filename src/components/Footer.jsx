import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-section">
          <h2>Zepz Store</h2>
          <p>Discover trendy fashion for men and women at affordable prices.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/men">Men</Link>
            </li>
            <li>
              <Link to="/women">Women</Link>
            </li>
            <li>
              <Link to="/wishlist">Wishlist</Link>
            </li>
            <li>
              <Link to="/cart">Bag</Link>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="footer-section">
          <h3>Customer Service</h3>

          <ul>
            <li>
              <Link to="/track-order">Track Order</Link>
            </li>

            <li>
              <Link to="/returnPolicy">Return Policy</Link>
            </li>

            <li>
              <a href="#">Shipping Info</a>
            </li>

            <li>
              <a href="#">FAQs</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📧 support@zepzstore.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Surat, Gujarat, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Zepz Store. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
