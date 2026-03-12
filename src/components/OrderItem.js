import React from 'react';
import { ListGroup, Button, Badge } from 'react-bootstrap';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

const OrderItem = ({ orderItem, onIncrease, onDecrease, onRemove }) => {
  const total = orderItem.price * orderItem.quantity;

  return (
    <ListGroup.Item>
      <div className="d-flex justify-content-between align-items-center">
        <div className="flex-grow-1">
          <strong>{orderItem.name}</strong>
          <div className="text-muted small">₺{orderItem.price.toFixed(2)} x {orderItem.quantity}</div>
        </div>
        <div className="d-flex align-items-center gap-2">
          <div className="btn-group btn-group-sm">
            <Button variant="outline-secondary" size="sm" onClick={() => onDecrease(orderItem.productId)}>
              <FaMinus />
            </Button>
            <Badge bg="secondary" className="d-flex align-items-center px-3">
              {orderItem.quantity}
            </Badge>
            <Button variant="outline-secondary" size="sm" onClick={() => onIncrease(orderItem.productId)}>
              <FaPlus />
            </Button>
          </div>
          <strong className="text-success" style={{ minWidth: '80px', textAlign: 'right' }}>
            ₺{total.toFixed(2)}
          </strong>
          <Button variant="outline-danger" size="sm" onClick={() => onRemove(orderItem.productId)}>
            <FaTrash />
          </Button>
        </div>
      </div>
    </ListGroup.Item>
  );
};

export default OrderItem;
