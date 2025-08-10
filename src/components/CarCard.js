import React from "react";
import { Card, Badge } from "react-bootstrap";
import CategoryButton from "./CategoryButtons";

function CarCard({ car, cart, onAddToCart, onRemoveFromCart }) {
  // ✅ หาสินค้าใน cart แล้วดึง quantity ออกมา
  const itemInCart = cart.find((c) => c.id === car.id);
  const count = itemInCart ? itemInCart.quantity : 0;

  return (
    <Card className="h-100 shadow-sm">
      {car.label && (
        <Badge
          bg={car.labelColor || "secondary"}
          className="position-absolute m-2"
          style={{ top: 0, left: 0 }}
        >
          {car.label}
        </Badge>
      )}

      <Card.Img
        variant="top"
        src={car.image}
        alt={car.title}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <Card.Body>
        <Card.Title>{car.title}</Card.Title>
        <Card.Text>{car.desc}</Card.Text>
        <ul className="list-unstyled small text-muted mb-3">
          <li>📍 {car.miles}</li>
          <li>⛽ {car.fuel}</li>
          <li>⚙ {car.gear}</li>
        </ul>
        <h5 className="fw-bold">{car.price}</h5>

        <CategoryButton
          count={count}
          onAdd={() => onAddToCart(car)}
          onRemove={() => onRemoveFromCart(car)}
        />
      </Card.Body>
    </Card>
  );
}

export default CarCard;
