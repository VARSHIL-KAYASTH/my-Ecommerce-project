import { useState } from "react";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState("");

  const orders = [
    { id: "ORD001", status: "📦 Packed" },
    { id: "ORD002", status: "🚚 Shipped" },
    { id: "ORD003", status: "🎉 Delivered" },
  ];

  const handleTrack = () => {
    if (!orderId) {
      alert("Please enter an Order ID");
      return;
    }

    const order = orders.find(
      (item) => item.id.toLowerCase() === orderId.toLowerCase(),
    );

    if (order) {
      setStatus(order.status);
    } else {
      setStatus("❌ Order Not Found");
    }
  };

  return (
    <div className="track-order-page">
      <h1>📦 Track Your Order</h1>

      <p>Enter your Order ID below to check the latest status of your order.</p>

      <div className="track-box">
        <input
          type="text"
          placeholder="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />

        <button onClick={handleTrack}>Track Order</button>
      </div>

      {status && (
        <div className="status-box">
          <h2>Current Status</h2>
          <p>{status}</p>
        </div>
      )}

      <div className="order-status">
        <h3>Order Status Steps</h3>

        <ul>
          <li>✅ Order Confirmed</li>
          <li>📦 Packed</li>
          <li>🚚 Shipped</li>
          <li>🏠 Out for Delivery</li>
          <li>🎉 Delivered</li>
        </ul>
      </div>
    </div>
  );
}

export default TrackOrder;
