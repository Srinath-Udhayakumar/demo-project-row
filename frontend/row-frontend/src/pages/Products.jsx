import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts, addCartItem } from "../services/api";
import { isLoggedIn } from "../util/auth";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [quantities, setQuantities] = useState({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadProducts("");
  }, []);

  const loadProducts = async (name) => {
    try {
      const res = await getProducts(name);
      setProducts(res.data);
      setError("");
    } catch {
      setError("Failed to load products");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadProducts(search);
  };

  const handleQtyChange = (id, val) => {
    setQuantities({ ...quantities, [id]: val });
  };

  const handleAddToCart = async (productId) => {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }
    const qty = parseInt(quantities[productId]) || 1;
    try {
      await addCartItem({ productId, quantity: qty });
      setMessage("Item added to cart!");
      setError("");
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add item");
    }
  };

  return (
    <div className="container">
      <h2>Products</h2>
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}
      {products.length === 0 ? (
        <div className="empty-msg">No products found.</div>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <div key={p.id} className="product-card">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="price">${parseFloat(p.price).toFixed(2)}</div>
              <div className="stock">In stock: {p.stock}</div>
              <div className="qty-row">
                <label>Qty:</label>
                <input
                  type="number"
                  min="1"
                  max={p.stock}
                  value={quantities[p.id] || 1}
                  onChange={(e) => handleQtyChange(p.id, e.target.value)}
                />
              </div>
              <button className="btn-primary" onClick={() => handleAddToCart(p.id)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
