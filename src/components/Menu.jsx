import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {!open && (
        <div className="menu-btn" onClick={() => setOpen(true)}>
          <FiMenu />
        </div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${open ? "active" : ""}`}>
        {/* Separate Close Button */}
        <div className="close-btn" onClick={() => setOpen(false)}>
          ✕
        </div>
        <a href="/">Home</a>
        <a href="/women">Women</a>
        <a href="/men">Men</a>

        <Link to="/collections" onClick={() => setOpen(false)}>
          Collections
        </Link>
        <Link to="/WhatsNew" onClick={() => setOpen(false)}>
          WhatsNew
        </Link>
        <Link to="/contact" onClick={() => setOpen(false)}>
          Contact
        </Link>
        <Link to="/admin" onClick={() => setOpen(false)}>
          Admin Panel
        </Link>
      </div>
    </>
  );
}

export default Menu;
