import logo from "../assets/logo.png";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Menu from "./Menu";

import HeaderOffer from "./HeaderOffer";

function Header({
  search,
  setSearch,
  cart,
  setCart,
  increaseQuantity,
  decreaseQuantity,
}) {
  const [showDropdown, setShowDropdown] = useState(false);

  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="header">
      <Menu />
      <img src={logo} alt="ZEPZ Store" className="logo" />

      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />
      </div>

      <div className="header-actions">
        {/* Cart Page Link */}
        <Link to="/cart" className="cart-icon" data-count={cart?.length || 0}>
          🛒
        </Link>

        {/* Profile */}
        <div ref={profileRef}>
          <div
            className="profile-icon"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            👤
          </div>

          {showDropdown && (
            <div className="profile-dropdown">
              <Link to="/login">👤 My Profile</Link>
              <Link to="/wishlist">❤️ Wishlist</Link>

              <Link to="/logout">🚪 Logout</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
