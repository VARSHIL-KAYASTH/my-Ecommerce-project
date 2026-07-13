import { useParams } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-details">
      {/* Left Side - Thumbnails */}
      <div className="thumbnails">
        {product.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={product.name}
            onClick={() => setSelectedImage(img)}
          />
        ))}
      </div>

      {/* Center - Main Image */}
      <div className="gallery">
        <img src={selectedImage} alt={product.name} className="main-image" />
      </div>

      {/* Right Side */}
      <div className="details">
        <h1>{product.name}</h1>

        <h2>₹{product.price}</h2>

        <p>{product.description}</p>

        <h3>Colors</h3>

        <div className="colors">
          {product.colors.map((color) => (
            <button
              key={color}
              className={selectedColor === color ? "active-color" : ""}
              onClick={() => setSelectedColor(color)}
            >
              {color}
            </button>
          ))}
        </div>

        <h3>Sizes</h3>

        <div className="sizes">
          {product.sizes.map((size) => (
            <button
              key={size}
              className={selectedSize === size ? "active-size" : ""}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        <h3>Quantity</h3>

        <div className="quantity">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
            -
          </button>

          <span>{quantity}</span>

          <button onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>

        <button className="cart-btn">Add To Cart</button>

        <button className="wish-btn">❤️ Wishlist</button>
      </div>
    </div>
  );
}
export default ProductDetails;
