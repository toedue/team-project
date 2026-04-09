import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import { getCurrentUser, logout } from './fakeAuth.js';

function HomePage() {
  const user = getCurrentUser();
  
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Welcome to E-Shop</h1>
      {user ? (
        <p>Hello, {user.name}! You are logged in.</p>
      ) : (
        <p>Please <Link to="/login">login</Link> or <Link to="/register">register</Link></p>
      )}
    </div>
  );
}

function Navbar() {
  const user = getCurrentUser();
  
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      backgroundColor: "#2c3e50",
      color: "white"
    }}>
      <h2 style={{ margin: 0 }}>🛒 E-Shop</h2>
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
        <Link to="/products" style={{ color: "white", textDecoration: "none" }}>Products</Link>
        <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>Cart</Link>
        {user ? (
          <>
            <span>👋 {user.name}</span>
            <button onClick={logout} style={{ background: "red", color: "white", border: "none", padding: "0.3rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
            <Link to="/register" style={{ color: "white", textDecoration: "none" }}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;