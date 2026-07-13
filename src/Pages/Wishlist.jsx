import { useState } from "react";

function Wishlist() {
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || [],
  );

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== id);

    setWishlist(updatedWishlist);

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  return (
    <div className="wishlist-page">
      <h2>❤️ My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        wishlist.map((item) => (
          <div className="wishlist-item" key={item.id}>
            <img src={item.image} alt={item.name} className="wishlist-image" />

            <div className="wishlist-details">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button
                className="remove-btn"
                onClick={() => removeFromWishlist(item.id)}
              >
                🗑 Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;
