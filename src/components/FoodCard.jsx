export default function FoodCard({
  food,
  rating = 0,
  onRateFood,
  onAddToCart,
}) {
  return (
    <article className="food-card">
      <img src={food.image} alt={food.name} className="food-image" />
      <div className="food-body">
        <div className="food-top">
          <h3 className="food-name">{food.name}</h3>
          <span
            className={`availability-badge ${
              food.available ? "available" : "unavailable"
            }`}
          >
            {food.available ? "Available" : "Unavailable"}
          </span>
        </div>

        <div className="food-subrow">
          <span className="food-category">{food.category}</span>

          <div
            className="star-rating"
            role="group"
            aria-label={`Rate ${food.name}`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`star-btn ${star <= rating ? "filled" : ""}`}
                onClick={() => onRateFood?.(food.id, star)}
                aria-label={`${star} star${star > 1 ? "s" : ""}`}
                title={`Rate ${star} / 5`}
              >
                ★
              </button>
            ))}
            <span className="rating-score">({rating}/5)</span>
          </div>
        </div>

        <p className="food-desc">{food.description}</p>

        <div className="food-footer">
          <span className="food-price">${food.price.toFixed(2)}</span>
          <button
            type="button"
            className="add-btn"
            disabled={!food.available}
            onClick={() => onAddToCart(food)}
          >
            {food.available ? "Add to Cart" : "Sold Out"}
          </button>
        </div>
      </div>
    </article>
  );
}
