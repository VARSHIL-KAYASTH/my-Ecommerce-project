import { Link } from "react-router-dom";

function Category() {
  return (
    <section className="categories">
      <h2>Shop By Category</h2>

      <div className="category-grid">
        <Link to="/men" className="category-card">
          👔 Men
        </Link>

        <Link to="/women" className="category-card">
          👗 Women
        </Link>
      </div>
    </section>
  );
}

export default Category;
