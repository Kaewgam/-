import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarComp from "./components/NavbarComp";
import HeroSection from "./components/HeroSection";
import CarList from "./components/CarList";
import Footer from "./components/Footer";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  const [cart, setCart] = useState([]);

  // ✅ state สำหรับเก็บเงื่อนไขค้นหา ที่ HeroSection จะอัปเดต
  const [filter, setFilter] = useState({
    make: "Any Makes",
    price: "All Prices",
  });

  const handleAddToCart = (car) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === car.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === car.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...car, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (car) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === car.id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleReset = () => {
    setCart([]);
    setFilter({
      make: "Any Makes",
      price: "All Prices",
    });
  };

  return (
    <div className="App">
      <NavbarComp
        cart={cart}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onReset={handleReset}
      />

      {/* ✅ ส่ง setFilter ให้ HeroSection เพื่ออัปเดตค่าค้นหา */}
      <HeroSection setFilter={setFilter} />

      {/* ✅ ส่ง filter ให้ CarList เพื่อนำไปกรอง cars ภายในไฟล์ CarList.js */}
      <CarList
        filter={filter}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
      />

      <Footer />
    </div>
  );
}

export default App;
