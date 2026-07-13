import { useEffect, useState } from "react";

function HeaderOffer() {
  const offers = [
    "🔥 Flat 70% OFF on Summer Collection",
    "🚚 Free Delivery on Orders Above ₹999",
    "🎉 Buy 2 Get 1 Free on Selected Items",
    "💳 Extra 10% OFF with HDFC Cards",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % offers.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return <div className="header-offer">{offers[current]}</div>;
}

export default HeaderOffer;
