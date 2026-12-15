export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <span className="cart-item-name">{item.name}</span>
        <span className="cart-item-price">
          ${item.price.toFixed(2)} each · Line: $
          {(item.price * item.quantity).toFixed(2)}
        </span>
      </div>

      <div className="cart-item-actions">
        <button
          type="button"
          className="qty-btn"
          aria-label={`Decrease quantity of ${item.name}`}
          onClick={() => onDecrease(item.id)}
        >
          -
        </button>
        <span className="qty-value">{item.quantity}</span>
        <button
          type="button"
          className="qty-btn"
          aria-label={`Increase quantity of ${item.name}`}
          onClick={() => onIncrease(item.id)}
        >
          +
        </button>
        <button
          type="button"
          className="remove-btn"
          onClick={() => onRemove(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
