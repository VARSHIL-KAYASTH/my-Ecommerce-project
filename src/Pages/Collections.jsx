import ProductList from "../components/ProductList";
import WhatsNew from "./WhatsNew";
import { useState } from "react";

function Collections({
  cart,
  setCart,
  wishlist,
  setWishlist,
  increaseQuantity,
  decreaseQuantity,
}) {
  const [selectedColors, setSelectedColors] = useState({});
  const [selectedSizes, setSelectedSizes] = useState({});
  const [quantities, setQuantities] = useState({});
  const [message, setMessage] = useState("");
  return (
    <>
      <h1 className="page-title">All Collections</h1>

      <ProductList cart={cart} setCart={setCart} />
    </>
  );
}

export default Collections;
