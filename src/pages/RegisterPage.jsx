import { useState } from 'react';
import { register } from '../fakeAuth.js';

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = register(name, email, password);
    
    if (result.success) {
      window.location.href = '/';
    } else {
      setError(result.error);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh",
      backgroundColor: "#121212",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "1rem"
    }}>
      <div style={{ 
        maxWidth: "450px", 
        width: "100%",
        margin: "0 auto", 
        padding: "2.5rem", 
        backgroundColor: "#1E1E1E",
        border: "1px solid #333",
        borderRadius: "12px",
        textAlign: "left"
      }}>
        <h2 style={{ color: "white", marginBottom: "0.5rem", fontSize: "1.8rem" }}>Sign up</h2>
        <p style={{ color: "#888", marginBottom: "2rem" }}>Create an account to get started.</p>
        
        {error && <p style={{ color: "#ff4444", marginBottom: "1rem", padding: "0.5rem", backgroundColor: "rgba(255,68,68,0.1)", borderRadius: "4px" }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1.5rem", textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", color: "#ccc", fontSize: "0.9rem" }}>Full Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
              style={{ 
                width: "100%", 
                padding: "0.75rem", 
                backgroundColor: "#2A2A2A",
                border: "1px solid #444",
                borderRadius: "6px",
                color: "white",
                fontSize: "1rem",
                boxSizing: "border-box"
              }}
            />
          </div>
          
          <div style={{ marginBottom: "1.5rem", textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", color: "#ccc", fontSize: "0.9rem" }}>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              style={{ 
                width: "100%", 
                padding: "0.75rem", 
                backgroundColor: "#2A2A2A",
                border: "1px solid #444",
                borderRadius: "6px",
                color: "white",
                fontSize: "1rem",
                boxSizing: "border-box"
              }}
            />
          </div>
          
          <div style={{ marginBottom: "1.5rem", textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", color: "#ccc", fontSize: "0.9rem" }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              style={{ 
                width: "100%", 
                padding: "0.75rem", 
                backgroundColor: "#2A2A2A",
                border: "1px solid #444",
                borderRadius: "6px",
                color: "white",
                fontSize: "1rem",
                boxSizing: "border-box"
              }}
            />
          </div>
          
          <button 
            type="submit" 
            style={{ 
              width: "100%",
              backgroundColor: "#007BFF",
              color: "white",
              padding: "0.75rem",
              border: "none",
              borderRadius: "6px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
              marginBottom: "1rem"
            }}
          >
            Sign Up
          </button>
        </form>
        
        <p style={{ textAlign: "center", color: "#888", marginTop: "1rem" }}>
          Already have an account? <a href="/login" style={{ color: "#007BFF", textDecoration: "none" }}>Log in</a>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;