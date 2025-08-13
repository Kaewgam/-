import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

const SearchBar = ({ onSearch }) => {
  const [make, setMake] = useState("Any Makes");
  const [price, setPrice] = useState("All Prices");

const handleSearch = () => {
  if (typeof onSearch === "function") {
    onSearch({ make, price });
  }
};


  return (
    <Form className="p-3 bg-white rounded shadow">
      <Row className="g-2">
        <Col md>
          <Form.Select value={make} onChange={(e) => setMake(e.target.value)}>
            <option>Any Makes</option>
            <option>Nissan</option>
            <option>Toyota</option>
            <option>Mazda</option>
          </Form.Select>
        </Col>
        <Col md>
          <Form.Select value={price} onChange={(e) => setPrice(e.target.value)}>
            <option>All Prices</option>
            <option>$0 - $50,000</option>
            <option>$50,001 - $500,000</option>
          </Form.Select>
        </Col>
        <Col md="auto">
          <Button variant="primary" onClick={handleSearch}>
            Search Cars
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default SearchBar;
