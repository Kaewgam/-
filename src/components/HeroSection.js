import React, { useState } from "react";
import SearchBar from './SearchBar';

import "../App.css"; // ใช้สไตล์ร่วมกับ App

export default function HeroSection() {
  const [selected, setSelected] = useState("All");
  const options = ["All", "New", "Used"];

  return (
    <div className="hero-section">
      {/* พื้นหลังมืดทับรูป */}
      <div className="overlay"></div>

      {/* เนื้อหากลางจอ */}
      <div className="hero-content text-center text-white">
        <p className="lead">Find cars for sale and for rent near you</p>
        <h1 className="fw-bold mb-3">Find Your Perfect Car</h1>

        {/* ปุ่มเลือก All / New / Used */}
        <div className="mt-3 mb-3">
          {options.map((option, index) => (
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

        {/* SearchBar อยู่บนรูป */}
        <div className="search-wrapper mt-4">
          <SearchBar />
        </div>

       
      </div>
    </div>
  );
}
