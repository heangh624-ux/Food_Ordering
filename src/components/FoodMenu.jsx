import FoodCard from "./FoodCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./categoryFilter";

export default function FoodMenu({
  foods,
  searchTerm,
  onSearch,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  ratings = {},
  onRateFood,
}) {
  return (
    <section className="section-card" aria-label="Food Menu">
      <div className="menu-header">
        <h2 className="section-title" style={{ marginBottom: 0 }}>
          Food Menu
        </h2>
        <div className="menu-controls">
          <SearchBar searchTerm={searchTerm} onSearch={onSearch} />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
          />
        </div>
      </div>

      {foods.length === 0 ? (
        <div className="empty-state">
          No matching food items found. Try another keyword or category.
        </div>
      ) : (
        <div className="food-grid">
          {foods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              rating={ratings[food.id] ?? food.rating ?? 0}
              onRateFood={onRateFood}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
