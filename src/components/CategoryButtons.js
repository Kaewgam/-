import React from "react";
import { Button, ButtonGroup } from "react-bootstrap";

const CategoryButton = ({ count, onAdd, onRemove }) => {
  return (
    <ButtonGroup>
      <Button variant="outline-secondary" onClick={onRemove} disabled={count === 0}>
        –
      </Button>
      <Button variant="light" disabled style={{ width: "50px" }}>
        {count}
      </Button>
      <Button variant="outline-secondary" onClick={onAdd}>
        +
      </Button>
    </ButtonGroup>
  );
};

export default CategoryButton;
