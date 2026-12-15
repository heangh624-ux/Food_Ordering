export default function CheckoutForm({
  customerInfo,
  formErrors,
  isCartEmpty,
  onFieldChange,
  onSubmit,
}) {
  return (
    <section className="section-card" aria-label="Checkout Form">
      <h2 className="section-title">Checkout Details</h2>

      <form className="checkout-form" onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="customerName">Customer Name *</label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            className={`form-control ${formErrors.customerName ? "has-error" : ""}`}
            placeholder="e.g., Sokha Chan"
            value={customerInfo.customerName}
            onChange={onFieldChange}
          />
          {formErrors.customerName && (
            <span className="error-text">{formErrors.customerName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">Phone Number *</label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            className={`form-control ${formErrors.phoneNumber ? "has-error" : ""}`}
            placeholder="e.g., 012 345 678"
            value={customerInfo.phoneNumber}
            onChange={onFieldChange}
          />
          {formErrors.phoneNumber && (
            <span className="error-text">{formErrors.phoneNumber}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="deliveryAddress">Delivery Address *</label>
          <textarea
            id="deliveryAddress"
            name="deliveryAddress"
            rows="2"
            className={`form-control ${formErrors.deliveryAddress ? "has-error" : ""}`}
            placeholder="Street, Sangkat / Commune, City"
            value={customerInfo.deliveryAddress}
            onChange={onFieldChange}
          />
          {formErrors.deliveryAddress && (
            <span className="error-text">{formErrors.deliveryAddress}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="paymentMethod">Payment Method</label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            className="form-control"
            value={customerInfo.paymentMethod}
            onChange={onFieldChange}
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="orderNote">Order Note (Optional)</label>
          <input
            id="orderNote"
            name="orderNote"
            type="text"
            className="form-control"
            placeholder="Less spicy, call on arrival..."
            value={customerInfo.orderNote}
            onChange={onFieldChange}
          />
        </div>

        {formErrors.cart && (
          <span className="error-text">{formErrors.cart}</span>
        )}

        <button
          type="submit"
          className="submit-order-btn"
          disabled={isCartEmpty}
        >
          {isCartEmpty ? "Add Items to Checkout" : "Place Order"}
        </button>
      </form>
    </section>
  );
}
