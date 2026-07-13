import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <img
        src="https://cdn.dribbble.com/userupload/44933206/file/87f469b9fd91fb17db158fdf0e88ea4a.png?resize=1504x1128&vertical=center"
        alt="Fashion Banner"
        className="hero-banner"
      />

      <div className="hero-overlay">
        <div className="hero-content">
          <h4>NEW COLLECTION 2026</h4>

          <h1>
            Elevate Your <span>Style</span>
          </h1>

          <p>Discover the latest fashion trends.</p>

          <button onClick={() => navigate("/collections")}>Shop New</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
