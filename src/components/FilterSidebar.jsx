import "./FilterSidebar.css";

function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
  selectedColor,
  setSelectedColor,
  price,
  setPrice,
  resetFilters,
}) {
  const colors = ["Black", "White", "Blue"];

  return (
    <div className="filter-sidebar">
      <h2>Filters</h2>

      <hr />

      <h3>Category</h3>

      <button onClick={() => setSelectedCategory("")}>All</button>

      <button onClick={() => setSelectedCategory("men")}>Men</button>

      <button onClick={() => setSelectedCategory("women")}>Women</button>

      <hr />

      <h3>Price</h3>

      <input
        type="range"
        min="0"
        max="5000"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
      />

      <p>₹0 - ₹{price}</p>

      <hr />

      <h3>Colors</h3>

      <div className="colors">
        {colors.map((color) => (
          <button key={color} onClick={() => setSelectedColor(color)}>
            {color}
          </button>
        ))}
      </div>

      <hr />

      <button className="reset" onClick={resetFilters}>
        Reset Filter
      </button>
    </div>
  );
}

export default FilterSidebar;
