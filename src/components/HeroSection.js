import React, { useState } from "react";
import SearchBar from './SearchBar';
import "../App.css";

export default function HeroSection({ setFilter }) { // ✅ เปลี่ยนชื่อให้ตรงกับ App.js
  const [selected, setSelected] = useState("All");
  const options = ["All", "New", "Used"];

  return (
    <div className="hero-section">
      <div className="overlay"></div>
      <div className="hero-content text-center text-white">
        <p className="lead">Find cars for sale and for rent near you</p>
        <h1 className="fw-bold mb-3">Find Your Perfect Car</h1>

        <div className="mt-3 mb-3">
          {options.map((option) => (
            <span
              key={option}
              className={`mx-2 ${selected === option ? "selected" : ""}`}
              onClick={() => setSelected(option)}
              style={{ cursor: "pointer" }}
            >
              {option}
            </span>
          ))}
        </div>

        {/* ✅ ส่ง setFilter ให้ SearchBar ใช้อัปเดตค่า filter */}
        <div className="search-wrapper mt-4">
          <SearchBar onSearch={setFilter} />
        </div>
      </div>
    </div>
  );
}
