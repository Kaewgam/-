import React from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

const SearchBar = () => {
  return (
    <Form className="p-3 bg-white rounded shadow">
      <Row className="g-2">
        <Col md>
          <Form.Select>
            <option>Any Makes</option>
            <option>Nissan</option>
            <option>Toyota</option>
            <option>Mazda</option>
          </Form.Select>
        </Col>
        <Col md>
          <Form.Select>
            <option>All Prices</option>
            <option>$0 - $20,000</option>
            <option>$20,000 - $50,000</option>
          </Form.Select>
        </Col>
        <Col md="auto">
          <Button variant="primary">Search Cars</Button>
        </Col>
      </Row>
    </Form>
  );
};

export default SearchBar;
