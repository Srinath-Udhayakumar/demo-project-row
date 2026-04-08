import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, removeToken, getRole } from "../util/auth";

function Navbar() {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();
  const role = getRole();

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h2>🍔 FoodOrder</h2>
      <nav>
        <Link to="/products">Products</Link>
        {loggedIn && <Link to="/cart">Cart</Link>}
        {loggedIn && <Link to="/orders">Orders</Link>}
        {!loggedIn && <Link to="/login">Login</Link>}
        {!loggedIn && <Link to="/register">Register</Link>}
      </nav>
      {loggedIn && (
        <button onClick={handleLogout}>Logout{role === "ADMIN" ? " (Admin)" : ""}</button>
      )}
    </div>
  );
}

export default Navbar;
