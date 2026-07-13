function Cart({ cart, removeFromCart, increaseQuantity, decreaseQuantity }) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0,
  );

  const delivery = subtotal > 999 ? 0 : 99;
  const total = subtotal + delivery;

  return (
    <div className="cart-container">
      {/* Left Side */}
      <div className="cart-left">
        <h2 className="cart-title">Shopping Cart</h2>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your Cart is Empty</h2>
          </div>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} className="cart-image" />

              <div className="cart-details">
                <h3>{item.name}</h3>

                <p>
                  <strong>Size:</strong> {item.size || "M"}
                </p>

                <p>
                  <strong>Color:</strong> {item.color || "Black"}
                </p>

                <p className="stock">✓ In Stock</p>

                <div className="price-row">
                  <span className="new-price">₹{item.price}</span>

                  <span className="old-price">
                    ₹{item.oldPrice || item.price + 500}
                  </span>

                  <span className="discount">
                    -
                    {Math.round(
                      (((item.oldPrice || item.price + 500) - item.price) /
                        (item.oldPrice || item.price + 500)) *
                        100,
                    )}
                    %
                  </span>
                </div>

                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>

                  <span>{item.quantity || 1}</span>

                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  🗑 Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Right Side */}
      <div className="cart-right">
        <h2 className="summary-title">Order Summary</h2>

        <div className="summary-row">
          <span>Items</span>
          <span>{cart.length}</span>
        </div>

        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>

        <div className="summary-row">
          <span>Delivery</span>
          <span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
        </div>

        <hr />

        <div className="total-row">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        <input
          type="text"
          placeholder="Enter Coupon Code"
          className="coupon-input"
        />

        <button className="checkout-btn">Proceed to Checkout</button>

        <div className="shipping-box">
          <h4>🚚 Free Shipping</h4>

          <p>
            {subtotal >= 999
              ? "Congratulations! You have FREE Delivery."
              : `Add ₹${999 - subtotal} more for FREE Delivery.`}
          </p>
        </div>

        <div className="secure-box">
          <h4>🔒 Secure Checkout</h4>

          <p>100% Secure Payments</p>

          <p>Visa • Mastercard • UPI • PayPal</p>
        </div>
      </div>
    </div>
  );
}

export default Cart;
