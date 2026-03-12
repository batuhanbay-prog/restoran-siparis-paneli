import React from 'react';
import { Card, ListGroup, Button, Alert, Form, InputGroup } from 'react-bootstrap';
import { FaCheckCircle, FaUtensils } from 'react-icons/fa';
import OrderItem from './OrderItem';

const OrderPanel = ({ order, total, onCheckout, onIncrease, onDecrease, onRemove, tableNumber, setTableNumber }) => {
  return (
    <Card className="shadow sticky-top" style={{ top: '20px' }}>
      <Card.Header className="bg-primary text-white">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            {tableNumber ? `🍽️ Masa ${tableNumber}` : 'Aktif Sipariş'}
          </h5>
          {tableNumber && (
            <small className="badge bg-light text-primary">{order.length} Ürün</small>
          )}
        </div>
      </Card.Header>
      <Card.Body className="p-0">
        {/* Masa Numarası Input */}
        {!tableNumber && (
          <div className="p-3 border-bottom bg-light">
            <Form.Group>
              <Form.Label className="small mb-1">🍽️ Masa/Müşteri No</Form.Label>
              <InputGroup size="sm">
                <Form.Control
                  type="text"
                  placeholder="Örn: 5"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                />
              </InputGroup>
            </Form.Group>
          </div>
        )}

        {order.length === 0 ? (
          <Alert variant="info" className="m-3">
            Sipariş boş. Menüden ürün ekleyin.
          </Alert>
        ) : (
          <>
            <ListGroup variant="flush" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {order.map((item) => (
                <OrderItem
                  key={item.productId}
                  orderItem={item}
                  onIncrease={onIncrease}
                  onDecrease={onDecrease}
                  onRemove={onRemove}
                />
              ))}
            </ListGroup>
            <div className="p-3 bg-light border-top">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Toplam:</h5>
                <h4 className="mb-0 text-success">₺{total.toFixed(2)}</h4>
              </div>
              <div className="d-grid">
                <Button variant="success" size="lg" onClick={onCheckout}>
                  <FaCheckCircle /> Ödeme Al ve Kapat
                </Button>
              </div>
            </div>
          </>
        )}
      </Card.Body>
    </Card>
  );
};

export default OrderPanel;
