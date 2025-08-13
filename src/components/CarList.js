import React, { useRef } from "react";
import CarCard from "./CarCard";
import { Button } from "react-bootstrap";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

const cars = [
  {
    id: 1,
    label: "Great Price",
    labelColor: "success",
    image: "https://m.media-amazon.com/images/I/71CBCZN85RL._AC_SL1500_.jpg",
    title: "Nissan Skyline GT-R R34",
    desc: "2.6L RB26DETT Twin-Turbo, 6-Speed Manual",
    miles: "25,000 Miles",
    fuel: "Petrol",
    gear: "Manual",
    price: "$120,000",
  },
  {
    id: 2,
    label: "Low Mileage",
    labelColor: "primary",
    image:
      "https://www-asia.nissan-cdn.net/content/dam/Nissan/th/vehicles/VLP/gt-r/bnr_GTR.png",
    title: "Nissan GT-R R35",
    desc: "3.8L VR38DETT Twin-Turbo V6, 6-Speed Dual-Clutch",
    miles: "10,000 Miles",
    fuel: "Petrol",
    gear: "Automatic",
    price: "$150,000",
  },
  {
    id: 3,
    label: "",
    labelColor: "",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy9RorcS3qhsgqEEl3RdeLFwIGfJGrpJ9zjg&s",
    title: "Toyota Supra MK4",
    desc: "3.0L 2JZ-GTE Twin-Turbo Inline-6, 6-Speed Manual",
    miles: "75,000 Miles",
    fuel: "Petrol",
    gear: "Manual",
    price: "$80,000",
  },
  {
    id: 4,
    label: "Hot Deal",
    labelColor: "danger",
    image:
      "https://www.topgear.com/sites/default/files/2022/06/1-Toyota-GR-Supra.jpg",
    title: "Toyota Supra MK5",
    desc: "3.0L Turbo Inline-6, 8-Speed Automatic",
    miles: "20,000 Miles",
    fuel: "Petrol",
    gear: "Automatic",
    price: "$50,000",
  },
  {
    id: 5,
    label: "Hot Deal",
    labelColor: "danger",
    image:
      "https://www.jdmbuysell.com/wp-content/uploads/2020/05/Mazda-RX-7-2.jpg",
    title: "Mazda RX-7",
    desc: "3.0L Turbo Inline-6, 8-Speed Automatic",
    miles: "20,000 Miles",
    fuel: "Petrol",
    gear: "Automatic",
    price: "$50,000",
  },
  {
    id: 6,
    label: "Hot Deal",
    labelColor: "danger",
    image:
      "https://i.gaw.to/content/photos/01/95/019516_2009_Mazda_RX-8.jpg?460x287",
    title: "Mazda RX-8",
    desc: "3.0L Turbo Inline-6, 8-Speed Automatic",
    miles: "20,000 Miles",
    fuel: "Petrol",
    gear: "Automatic",
    price: "$50,000",
  },
  {
    id: 7,
    label: "Hot Deal",
    labelColor: "danger",
    image: "https://ds.lnwfile.com/_/ds/_raw/bt/xg/zv.jpg",
    title: "Nissan GT-R R33",
    desc: "3.0L Turbo Inline-6, 8-Speed Automatic",
    miles: "20,000 Miles",
    fuel: "Petrol",
    gear: "Automatic",
    price: "$50,000",
  },
];

function CarList({ filter, onAddToCart, onRemoveFromCart, cart }) {
  const scrollRef = useRef(null);

  // ✅ กรอง cars ตาม filter ที่ได้จาก HeroSection ผ่าน App.js
  const filteredCars = cars.filter((car) => {
    let match = true;

    if (filter.make && filter.make !== "Any Makes") {
      match = car.title.toLowerCase().includes(filter.make.toLowerCase());
    }

    if (match && filter.price && filter.price !== "All Prices") {
      const [min, max] = filter.price.replace(/\$|,/g, "").split(" - ").map(Number);
      const carPrice = Number(car.price.replace(/\$|,/g, ""));
      match = carPrice >= min && carPrice <= max;
    }

    return match;
  });

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="section-container position-relative">
      <div className="d-flex justify-content-between align-items-center mb-3 px-3">
        <h2>Explore All Vehicles</h2>
        <div>
          <Button variant="light" onClick={scrollLeft} className="me-2">
            <ChevronLeft size={20} />
          </Button>
          <Button variant="light" onClick={scrollRight}>
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="d-flex overflow-auto car-scroll px-3"
        style={{ scrollBehavior: "smooth" }}
      >
        {filteredCars.map((car) => (
          <div key={car.id} className="me-3" style={{ minWidth: "300px" }}>
            <CarCard
              car={car}
              cart={cart}
              onAddToCart={onAddToCart}
              onRemoveFromCart={onRemoveFromCart}
            />
          </div>
        ))}

        {filteredCars.length === 0 && (
          <p className="text-muted px-3">No cars found</p>
        )}
      </div>
    </div>
  );
}

export default CarList;
