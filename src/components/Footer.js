import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  Facebook,
  Instagram,
  TelephoneFill,
  EnvelopeFill,
  GeoAltFill,
} from "react-bootstrap-icons";

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#343a40",
        color: "#fff",
        padding: "40px 0",
        marginTop: "50px",
      }}
    >
      <Container>
        <Row>
          <Col md={4} id="contact">
            <h5>Contact Us</h5>
            <p>
              <TelephoneFill /> +66 123 456 789
            </p>
            <p>
              <EnvelopeFill /> info@example.com
            </p>
            <p>
              <GeoAltFill /> 123 Main Street, Bangkok, Thailand
            </p>
          </Col>
          <Col md={4} id="about">
            <h5>About Us</h5>
            <p>
              เราจำหน่ายรถคุณภาพสูง ทั้งใหม่และมือสอง พร้อมบริการหลังการขายและการรับประกัน
            </p>
          </Col>
          <Col md={4}>
            <h5>Follow Us</h5>
            <div style={{ display: "flex", gap: "10px", fontSize: "1.5rem" }}>
              <a href="https://www.facebook.com" style={{ color: "#fff" }} target="_blank" rel="noopener noreferrer">
                <Facebook />
              </a>
              <a href="https://www.instagram.com" style={{ color: "#fff" }} target="_blank" rel="noopener noreferrer">
                <Instagram />
              </a>
            </div>
          </Col>
        </Row>
        <hr style={{ borderColor: "#555" }} />
        <p className="text-center mb-0">
          © {new Date().getFullYear()} Test Company. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
