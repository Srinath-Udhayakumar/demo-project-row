import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, removeCartItem, placeOrder } from "../services/api";

function Cart() {
  const [cart, setCart] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const res = await getCart();
      setCart(res.data);
    } catch {
      setError("Failed to load cart");
    }
  };

  const handleRemove = async (cartItemId) => {
    try {
      await removeCartItem(cartItemId);
      await loadCart();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to remove item");
    }
  };

  const handlePlaceOrder = async () => {
    try {
      await placeOrder();
      setMessage("Order placed successfully!");
      setError("");
      await loadCart();
      setTimeout(() => navigate("/orders"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to place order");
    }
  };

  const total =
    cart?.items?.reduce(
      (sum, item) => sum + parseFloat(item.price) * item.quantity,
      0
    ) || 0;

  return (
    <div className="container">
      <h2>My Cart</h2>
      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}
      {!cart || cart.items.length === 0 ? (
        <div className="empty-msg">Your cart is empty.</div>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.productName}</td>
                  <td>${parseFloat(item.price).toFixed(2)}</td>
                  <td>{item.quantity}</td>
                  <td>${(parseFloat(item.price) * item.quantity).toFixed(2)}</td>
                  <td>
                    <button className="btn-danger" onClick={() => handleRemove(item.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-total">
            Total: <span>${total.toFixed(2)}</span>
          </div>
          <div className="place-order-row">
            <button className="btn-order" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
