import { Link } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";
function ProductList({
  search = "",
  cart = [],
  setCart,
  increaseQuantity,
  decreaseQuantity,
  category = "all",
}) {
  const addToWishlist = (product) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find((item) => item.id === product.id);

    if (!exists) {
      wishlist.push(product);

      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      alert("Added to Wishlist ❤️");
    }
  };

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          image: product.images[0],
          quantity: 1,
        },
      ]);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="products">
      <h2>Featured Products</h2>

      <div className="products-grid">
        {filteredProducts.map((product) => {
          const cartItem = cart.find((item) => item.id === product.id);

          return (
            <div className="product-card" key={product.id}>
              <Link to={`/Product/${product.id}`} className="product-link">
                <img
                  src={
                    product.images
                      ? product.images[0]
                      : Array.isArray(product.image)
                        ? product.image[0]
                        : product.image
                  }
                  alt={product.name}
                />
              </Link>
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              {cartItem ? (
                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(product.id)}>
                    -
                  </button>

                  <span>{cartItem.quantity || 0}</span>

                  <button onClick={() => increaseQuantity(product.id)}>
                    +
                  </button>
                </div>
              ) : (
                <button onClick={() => addToCart(product)}>Add To Cart</button>
              )}
              <button onClick={() => addToWishlist(product)}>
                ❤️ Wishlist
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ProductList;
