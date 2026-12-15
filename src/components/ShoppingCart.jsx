import CartItem from "./cartItem";

export default function ShoppingCart({
  cartItems,
  totalQuantity,
  subtotal,
  deliveryFee,
  grandTotal,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <section className="section-card" aria-label="Shopping Cart">
      <h2 className="section-title">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-state">
          Your cart is empty. Add items from the menu to start an order.
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Total Quantity</span>
              <span>{totalQuantity}</span>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Grand Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
