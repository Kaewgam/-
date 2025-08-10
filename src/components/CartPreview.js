import React from "react";
import { ListGroup, Button, ButtonGroup, Image } from "react-bootstrap";

const CartPreview = ({ cart, onIncrease, onDecrease, onCheckout }) => {
  if (cart.length === 0) {
    return (
      <div style={{ padding: "10px" }}>
        <p className="mb-0">ไม่มีสินค้าในตะกร้า</p>
      </div>
    );
  }

  // ✅ คำนวณราคารวมทั้งหมด
  const totalPrice = cart.reduce((sum, item) => {
    const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
    return sum + priceNum * item.quantity;
  }, 0);

  return (
    <div style={{ minWidth: "300px" }}>
      <ListGroup variant="flush">
        {cart.map((item) => (
          <ListGroup.Item
            key={item.id}
            className="d-flex justify-content-between align-items-center"
          >
            <div className="d-flex align-items-center">
              {/* ✅ รูปสินค้า */}
              <Image
                src={item.image}
                alt={item.title}
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                  borderRadius: "5px",
                  marginRight: "10px",
                }}
              />
              <div>
                <div className="fw-bold">{item.title}</div>
                <small>{item.price}</small>
              </div>
            </div>

            {/* ปุ่มเพิ่ม/ลด */}
            <ButtonGroup size="sm">
              <Button variant="outline-secondary" onClick={() => onDecrease(item)}>
                –
              </Button>
              <Button variant="light" disabled style={{ width: "40px" }}>
                {item.quantity}
              </Button>
              <Button variant="outline-secondary" onClick={() => onIncrease(item)}>
                +
              </Button>
            </ButtonGroup>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {/* ✅ ราคารวม */}
      <div className="text-end fw-bold mt-2 px-3">
        ราคารวมทั้งหมด: ${totalPrice.toLocaleString()}
      </div>

      {/* ✅ ปุ่มชำระเงิน */}
      <div className="d-flex justify-content-end mt-2 px-3">
        <Button variant="success" onClick={onCheckout}>
          ชำระเงิน
        </Button>
      </div>
    </div>
  );
};

export default CartPreview;
