import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarComp from "./components/NavbarComp";
import HeroSection from "./components/HeroSection";
import CarList from "./components/CarList";
import Footer from "./components/Footer";

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (car) => {
  setCart((prev) => {
    const existingItem = prev.find((item) => item.id === car.id);
    if (existingItem) {
      // อัปเดตจำนวน
      return prev.map((item) =>
        item.id === car.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      // เพิ่มของใหม่ พร้อม quantity = 1
      return [...prev, { ...car, quantity: 1 }];
    }
  });
};


  const handleRemoveFromCart = (car) => {
  setCart((prev) => {
    return prev
      .map((item) =>
        item.id === car.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);
  });
};


  return (
    <div className="App">
      <NavbarComp
  cart={cart}
  cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} // รวมจำนวนทั้งหมด
  onAddToCart={handleAddToCart}
  onRemoveFromCart={handleRemoveFromCart}
/>
      <HeroSection />
      <CarList
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
      />
      <Footer />
    </div>
  );
}

export default App;
