import { useNavigate } from "react-router-dom";
import ProductList from "../components/ProductList";

function WomenProducts({ search, cart, setCart }) {
  const navigate = useNavigate();
  return (
    <>
      <button onClick={() => navigate("/")} className="back-btn">
        ← Back to Home
      </button>
      <ProductList
        search={search}
        cart={cart}
        setCart={setCart}
        category="women"
      />
    </>
  );
}

export default WomenProducts;
