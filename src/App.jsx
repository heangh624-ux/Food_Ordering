import { useEffect, useState } from "react";
import { DELIVERY_FEE, INITIAL_FOODS } from "./data/foods";
import Navbar from "./components/Navbar";
import FoodMenu from "./components/FoodMenu";
import ShoppingCart from "./components/ShoppingCart";
import CheckoutForm from "./components/CheckoutForm";
import OrderList from "./components/OrderList";
import OrderDetails from "./components/OrderDetails";

const CART_STORAGE_KEY = "quickbite_cart_v1";
const ORDERS_STORAGE_KEY = "quickbite_orders_v1";
const RATINGS_STORAGE_KEY = "quickbite_ratings_v1";

const INITIAL_CUSTOMER_INFO = {
  customerName: "",
  phoneNumber: "",
  deliveryAddress: "",
  paymentMethod: "Cash on Delivery",
  orderNote: "",
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [foods] = useState(INITIAL_FOODS);
  const [cartItems, setCartItems] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, []),
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [customerInfo, setCustomerInfo] = useState(INITIAL_CUSTOMER_INFO);
  const [formErrors, setFormErrors] = useState({});
  const [orders, setOrders] = useState(() =>
    loadFromStorage(ORDERS_STORAGE_KEY, []),
  );
  const [ratings, setRatings] = useState(() =>
    loadFromStorage(RATINGS_STORAGE_KEY, {}),
  );
  const [selectedOrderId, setSelectedOrderId] = useState(() => {
    const savedOrders = loadFromStorage(ORDERS_STORAGE_KEY, []);
    return savedOrders[0]?.orderNumber || null;
  });
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [activeView, setActiveView] = useState("menu"); // "menu" | "cart" | "orders"

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(ratings));
  }, [ratings]);

  // បញ្ជីមុខម្ហូបដែលបាន Filter និង Search
  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      selectedCategory === "All" || food.category === selectedCategory;
    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // ការគណនាតម្លៃក្នុង Cart
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryFee = cartItems.length > 0 ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleRateFood = (foodId, starValue) => {
    setRatings((prev) => ({
      ...prev,
      [foodId]: starValue,
    }));
  };

  const handleAddToCart = (food) => {
    if (!food.available) return;

    setOrderConfirmation(null);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          id: food.id,
          name: food.name,
          price: food.price,
          quantity: 1,
        },
      ];
    });
  };

  const handleIncreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const handleDecreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateCheckout = () => {
    const errors = {};
    const digitsOnlyPhone = customerInfo.phoneNumber.replace(/\D/g, "");

    if (cartItems.length === 0) {
      errors.cart = "Your cart is empty. Please add at least one item.";
    }
    if (!customerInfo.customerName.trim()) {
      errors.customerName = "Customer name is required.";
    }
    if (!customerInfo.phoneNumber.trim()) {
      errors.phoneNumber = "Phone number is required.";
    } else if (digitsOnlyPhone.length < 8 || digitsOnlyPhone.length > 15) {
      errors.phoneNumber = "Enter a valid phone number (8–15 digits).";
    }
    if (!customerInfo.deliveryAddress.trim()) {
      errors.deliveryAddress = "Delivery address is required.";
    }

    return errors;
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const errors = validateCheckout();
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) return;

    const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
    const newOrder = {
      orderNumber,
      createdAt: new Date().toLocaleString(),
      status: "Pending",
      customerInfo: {
        customerName: customerInfo.customerName.trim(),
        phoneNumber: customerInfo.phoneNumber.trim(),
        deliveryAddress: customerInfo.deliveryAddress.trim(),
        paymentMethod: customerInfo.paymentMethod,
        orderNote: customerInfo.orderNote.trim(),
      },
      items: cartItems.map((item) => ({ ...item })),
      subtotal,
      deliveryFee,
      grandTotal,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrderId(orderNumber);
    setCartItems([]);
    setCustomerInfo(INITIAL_CUSTOMER_INFO);
    setFormErrors({});
    setOrderConfirmation({
      orderNumber,
      grandTotal,
    });
  };

  const handleUpdateOrderStatus = (orderNumber, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.orderNumber === orderNumber
          ? { ...order, status: nextStatus }
          : order,
      ),
    );
  };

  const selectedOrder =
    orders.find((order) => order.orderNumber === selectedOrderId) || null;

  return (
    <div className="app-shell">
      <Navbar
        totalItems={totalQuantity}
        activeView={activeView}
        onSelectView={setActiveView}
        orderCount={orders.length}
      />

      <main className="container">
        {orderConfirmation && (
          <div className="confirmation-banner" role="status">
            <div>
              <strong>Order Confirmed!</strong> Your order{" "}
              <strong>{orderConfirmation.orderNumber}</strong> (Total:{" "}
              <strong>${orderConfirmation.grandTotal.toFixed(2)}</strong>) has
              been placed.
            </div>
            <button
              type="button"
              className="dismiss-btn"
              onClick={() => setOrderConfirmation(null)}
            >
              Dismiss
            </button>
          </div>
        )}

        {activeView === "menu" && (
          <FoodMenu
            foods={filteredFoods}
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onAddToCart={handleAddToCart}
            ratings={ratings}
            onRateFood={handleRateFood}
          />
        )}

        {activeView === "cart" && (
          <div className="orders-layout">
            <ShoppingCart
              cartItems={cartItems}
              totalQuantity={totalQuantity}
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              grandTotal={grandTotal}
              onIncrease={handleIncreaseQuantity}
              onDecrease={handleDecreaseQuantity}
              onRemove={handleRemoveItem}
            />

            <CheckoutForm
              customerInfo={customerInfo}
              formErrors={formErrors}
              isCartEmpty={cartItems.length === 0}
              onFieldChange={handleFieldChange}
              onSubmit={handleCheckoutSubmit}
            />
          </div>
        )}

        {activeView === "orders" && (
          <div className="orders-layout">
            <OrderList
              orders={orders}
              selectedOrderId={selectedOrderId}
              onSelectOrder={setSelectedOrderId}
            />
            <OrderDetails
              order={selectedOrder}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          </div>
        )}
      </main>
    </div>
  );
}
