export default function OrderList({ orders, selectedOrderId, onSelectOrder }) {
  return (
    <section className="section-card" aria-label="Order History">
      <h2 className="section-title">Order History</h2>

      {orders.length === 0 ? (
        <div className="empty-state">
          No orders yet. Complete a checkout to see your order history here.
        </div>
      ) : (
        <div className="order-list">
          {orders.map((order) => {
            const isSelected = order.orderNumber === selectedOrderId;
            return (
              <div
                key={order.orderNumber}
                role="button"
                tabIndex={0}
                className={`order-card ${isSelected ? "selected" : ""}`}
                onClick={() => onSelectOrder(order.orderNumber)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectOrder(order.orderNumber);
                  }
                }}
              >
                <div className="order-card-top">
                  <strong>{order.orderNumber}</strong>
                  <span className={`status-badge status-${order.status}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-meta">
                  <span>{order.customerInfo.customerName}</span>
                  <span>{order.createdAt}</span>
                  <strong>${order.grandTotal.toFixed(2)}</strong>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
