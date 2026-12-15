const CATEGORIES = ["All", "Rice", "Noodle", "Fast Food", "Drink"];

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
  return (
    <div className="category-group" role="group" aria-label="Food Categories">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          className={`category-btn ${selectedCategory === category ? "active" : ""}`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
