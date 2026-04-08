import { useState, useEffect } from "react";
import { getOrders, cancelOrder } from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await getOrders();
      setOrders(res.data);
    } catch {
      setError("Failed to load orders");
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await cancelOrder(id);
      setMessage("Order cancelled.");
      setError("");
      await loadOrders();
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to cancel order");
    }
  };

  return (
    <div className="container">
      <h2>My Orders</h2>
      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}
      {orders.length === 0 ? (
        <div className="empty-msg">No orders found.</div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <h3>Order #{order.id}</h3>
              <span className={`status-badge status-${order.status}`}>
                {order.status}
              </span>
            </div>
            <p style={{ fontSize: 13, color: "#888", marginBottom: 6 }}>
              Placed: {new Date(order.createdAt).toLocaleString()}
            </p>
            <p style={{ fontWeight: "bold", marginBottom: 8 }}>
              Total: ${parseFloat(order.totalAmount).toFixed(2)}
            </p>
            <div className="order-items">
              {order.items.map((item) => (
                <p key={item.id}>
                  {item.productName} × {item.quantity} — $
                  {(parseFloat(item.price) * item.quantity).toFixed(2)}
                </p>
              ))}
            </div>
            {order.status === "PENDING" && (
              <div style={{ marginTop: 12 }}>
                <button className="btn-danger" onClick={() => handleCancel(order.id)}>
                  Cancel Order
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
