const ORDER_STATUSES = ["Pending", "Preparing", "Completed", "Cancelled"];

export default function OrderDetails({ order, onUpdateStatus }) {
  return (
    <section className="section-card" aria-label="Order Details">
      <h2 className="section-title">Order Details</h2>

      {!order ? (
        <div className="empty-state">
          Select an order from the history list to inspect its details.
        </div>
      ) : (
        <div>
          <div className="detail-row">
            <span>Order Number</span>
            <strong>{order.orderNumber}</strong>
          </div>
          <div className="detail-row">
            <span>Status</span>
            <span className={`status-badge status-${order.status}`}>
              {order.status}
            </span>
          </div>
          <div className="detail-row">
            <span>Created At</span>
            <span>{order.createdAt}</span>
          </div>
          <div className="detail-row">
            <span>Customer</span>
            <span>{order.customerInfo.customerName}</span>
          </div>
          <div className="detail-row">
            <span>Phone</span>
            <span>{order.customerInfo.phoneNumber}</span>
          </div>
          <div className="detail-row">
            <span>Address</span>
            <span>{order.customerInfo.deliveryAddress}</span>
          </div>
          <div className="detail-row">
            <span>Payment</span>
            <span>{order.customerInfo.paymentMethod}</span>
          </div>
          {order.customerInfo.orderNote && (
            <div className="detail-row">
              <span>Note</span>
              <span>{order.customerInfo.orderNote}</span>
            </div>
          )}

          <ul className="detail-items">
            {order.items.map((item) => (
              <li key={item.id} className="detail-item">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </li>
            ))}
          </ul>

          <div className="detail-row">
            <span>Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="detail-row">
            <span>Delivery Fee</span>
            <span>${order.deliveryFee.toFixed(2)}</span>
          </div>
          <div className="detail-row">
            <strong>Grand Total</strong>
            <strong>${order.grandTotal.toFixed(2)}</strong>
          </div>

          <div className="admin-control">
            <label htmlFor="adminStatusSelect">
              Admin Demo: Update Order Status
            </label>
            <select
              id="adminStatusSelect"
              value={order.status}
              onChange={(e) =>
                onUpdateStatus(order.orderNumber, e.target.value)
              }
            >
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </section>
  );
}
