import products from "../data/products";
import { useState, useRef } from "react";

function WhatsNew({ cart, setCart, increaseQuantity, decreaseQuantity }) {
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const timerRef = useRef(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedFabric, setSelectedFabric] = useState("");
  const [availability, setAvailability] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  let newProducts = products.filter(
    (item) =>
      item.isNew && item.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (selectedSize) {
    newProducts = newProducts.filter((item) =>
      item.sizes.includes(selectedSize),
    );
  }

  if (selectedFabric) {
    newProducts = newProducts.filter((item) => item.fabric === selectedFabric);
  }
  if (priceFilter === "0-500") {
    newProducts = newProducts.filter(
      (item) => item.price >= 0 && item.price <= 500,
    );
  }

  if (priceFilter === "500-1000") {
    newProducts = newProducts.filter(
      (item) => item.price > 500 && item.price <= 1000,
    );
  }

  if (priceFilter === "1000-2000") {
    newProducts = newProducts.filter(
      (item) => item.price > 1000 && item.price <= 2000,
    );
  }

  if (priceFilter === "2000+") {
    newProducts = newProducts.filter((item) => item.price > 2000);
  }
  if (availability) {
    newProducts = newProducts.filter(
      (item) => item.availability === availability,
    );
  }

  switch (sortBy) {
    case "low":
      newProducts.sort((a, b) => a.price - b.price);
      break;

    case "high":
      newProducts.sort((a, b) => b.price - a.price);
      break;

    case "best":
      newProducts.sort((a, b) => b.bestSelling - a.bestSelling);
      break;

    case "new":
      newProducts.sort((a, b) => b.dateAdded - a.dateAdded);
      break;

    case "old":
      newProducts.sort((a, b) => a.dateAdded - b.dateAdded);
      break;

    default:
      break;
  }
  console.log(newProducts);
  const showMessage = (text) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setMessage(text);

    timerRef.current = setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      increaseQuantity(product.id);
      showMessage("✅ Quantity increased");
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);

      showMessage("✅ Product added to cart");
    }
  };

  const addToWishlist = (product) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    console.log("Wishlist clicked", product);
    const exists = wishlist.find((item) => item.id === product.id);

    if (!exists) {
      localStorage.setItem("wishlist", JSON.stringify([...wishlist, product]));
      showMessage("Added to Wishlist ❤️");
    }
  };

  return (
    <>
      {message && <div className="top-message">{message}</div>}
      <div className="whats-new">
        <h1>New Arrivals</h1>
        <div className="whatsnew-search">
          <input
            type="text"
            placeholder="🔍 Search New Arrivals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-bar">
          <div className="filters">
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              <option value="">Size</option>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>

            <select
              value={selectedFabric}
              onChange={(e) => setSelectedFabric(e.target.value)}
            >
              <option value="">Fabric</option>
              <option>Cotton</option>
              <option>Denim</option>
              <option>Linen</option>
              <option>Polyester</option>
            </select>

            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
            >
              <option value="">Price</option>
              <option value="0-500">₹0 - ₹500</option>
              <option value="500-1000">₹500 - ₹1000</option>
              <option value="1000-2000">₹1000 - ₹2000</option>
              <option value="2000+">Above ₹2000</option>
            </select>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
            >
              <option value="">Availability</option>
              <option>In Stock</option>
              <option>Out Of Stock</option>
            </select>
          </div>

          <div className="sort">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="">Sort By</option>
              <option value="new">Newest</option>
              <option value="old">Oldest</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
              <option value="best">Best Selling</option>
            </select>
          </div>
        </div>
        <div className="new-products">
          {newProducts.map((item) => {
            const cartItem = cart.find((cartItem) => cartItem.id === item.id);

            return (
              <div className="new-card" key={item.id}>
                <img src={item.images[0]} alt={item.name} />

                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button onClick={() => addToWishlist(item)}>❤️ Wishlist</button>

                {!cartItem ? (
                  <button onClick={() => addToCart(item)}>Add To Cart</button>
                ) : (
                  <div className="quantity-controls">
                    <button
                      onClick={() => {
                        decreaseQuantity(item.id);
                        showMessage("➖ Quantity decreased");
                      }}
                    >
                      -
                    </button>
                    <span>{cartItem.quantity}</span>

                    <button
                      onClick={() => {
                        increaseQuantity(item.id);
                        showMessage("✅ Quantity increased");
                      }}
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default WhatsNew;
