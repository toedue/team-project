import React from "react";
import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components/common/Navbar";
import { HomePage } from "./features/home/Home";
import { Footer } from "./components/common/Footer";
import { ProductDetails } from "./features/products/ProductDetails";
import { ProductsPage } from "./features/products/ProductsPage";
import { LoginPage } from "./features/auth/LoginPage";
import { RegisterPage } from "./features/auth/RegisterPage"; // ADD THIS

function App() {
  return (
    <div className="min-h-screen bg-[#F9F9F9] flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} /> {/* ADD THIS */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
