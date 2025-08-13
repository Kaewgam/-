import React, { useState } from "react";
import { Nav, Navbar, Container, Badge } from "react-bootstrap";
import { CartFill } from "react-bootstrap-icons";
import CartPreview from "./CartPreview";

export default function NavbarComp({ cart, cartCount, onAddToCart, onRemoveFromCart, onReset }) {
  const [showCart, setShowCart] = useState(false);

  return (
    <>
      <Navbar expand="lg" className="navbar-custom">
        <Container>
          <Navbar.Brand
            href="#"
            className="fw-bold"
            style={{ cursor: "pointer" }}
            onClick={e => {
              e.preventDefault();
              window.location.hash = ""; // ลบ hash ออกจาก URL
              onReset();
            }}
          >
            BOXCARS
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
              
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ปุ่มตะกร้าลอย */}
      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 1050,
          background: "white",
          borderRadius: "50%",
          padding: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          cursor: "pointer",
        }}
        onClick={() => setShowCart((prev) => !prev)}
      >
        <CartFill size={26} />
        {cartCount > 0 && (
          <Badge
            bg="danger"
            pill
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              transform: "translate(50%, -50%)",
            }}
          >
            {cartCount}
          </Badge>
        )}
      </div>

      {/* Popup แสดงตะกร้า */}
      {showCart && (
        <div
          style={{
            position: "fixed",
            top: "70px",
            right: "20px",
            background: "white",
            border: "1px solid #ddd",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
            zIndex: 2000,
          }}
        >

{/* ส่ง onIncrease, onDecrease ไปให้ CartPreview */}
          <CartPreview
            cart={cart}
            onIncrease={onAddToCart}
            onDecrease={onRemoveFromCart}
          />        </div>
      )}
    </>
  );
}
