import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import Logout from "./Pages/Logout";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Category from "./components/Category";
import ProductList from "./components/ProductList";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import Collections from "./Pages/Collections";
import Contact from "./Pages/Contact";
import WhatsNew from "./Pages/WhatsNew";
import Newsletter from "./components/NewsLetter";
import Cart from "./Pages/Cart";
import MenProducts from "./Pages/MenProducts";
import WomenProduct from "./Pages/WomenProduct";
import Wishlist from "./Pages/Wishlist";
import TrackOrder from "./Pages/TrackOrder";
import SizeChart from "./Pages/SizeChart";
import HeaderOffer from "./components/HeaderOffer";
import ReturnPolicy from "./Pages/ReturnPolicy";
import Admin from "./Pages/Admin";
import ProductDetails from "./Pages/ProductDetails";
function Home({
  search,
  setSearch,
  cart,
  setCart,
  increaseQuantity,
  decreaseQuantity,
}) {
  return (
    <>
      <HeaderOffer />
      <Header
        search={search}
        setSearch={setSearch}
        cart={cart}
        setCart={setCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
      />

      <Hero />

      <Category />

      <ProductList
        search={search}
        cart={cart}
        setCart={setCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
      />

      <Reviews />
      <Newsletter />
      <Footer />
    </>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item,
        )
        .filter((item) => (item.quantity || 1) > 0),
    );
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            search={search}
            setSearch={setSearch}
            cart={cart}
            setCart={setCart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
          />
        }
      />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route
        path="/cart"
        element={
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
          />
        }
      />
      <Route
        path="/wishlist"
        element={<Wishlist wishlist={wishlist} setWishlist={setWishlist} />}
      />
      <Route
        path="/men"
        element={<MenProducts search={search} cart={cart} setCart={setCart} />}
      />

      <Route
        path="/women"
        element={<WomenProduct search={search} cart={cart} setCart={setCart} />}
      />
      <Route
        path="/Whatsnew"
        element={
          <WhatsNew
            cart={cart}
            setCart={setCart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
          />
        }
      />
      <Route
        path="/collections"
        element={
          <Collections
            cart={cart}
            setCart={setCart}
            wishlist={wishlist}
            setWishlist={setWishlist}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
          />
        }
      />
      <Route path="/size-chart" element={<SizeChart />} />
      <Route path="/track-order" element={<TrackOrder />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/logout" element={<Logout />} />

      <Route path="/contact" element={<Contact />} />
      <Route path="/ReturnPolicy" element={<ReturnPolicy />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}
export default App;
