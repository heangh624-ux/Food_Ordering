export default function Navbar({
  totalItems,
  activeView,
  onSelectView,
  orderCount,
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onSelectView("menu")}
        >
          <span>🍜 TH Food store</span>
        </button>

        <nav className="nav-links" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-btn ${activeView === "menu" ? "active" : ""}`}
            onClick={() => onSelectView("menu")}
          >
            Menu
          </button>

          <button
            type="button"
            className={`nav-btn ${activeView === "cart" ? "active" : ""}`}
            onClick={() => onSelectView("cart")}
          >
            Menu &amp; Cart
            <span className="cart-badge">{totalItems}</span>
          </button>

          <button
            type="button"
            className={`nav-btn ${activeView === "orders" ? "active" : ""}`}
            onClick={() => onSelectView("orders")}
          >
            Orders ({orderCount})
          </button>
        </nav>
      </div>
    </header>
  );
}
