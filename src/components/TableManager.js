import React from 'react';
import { Card, ListGroup, Button, Badge, Alert, Form, InputGroup } from 'react-bootstrap';
import { FaCheckCircle, FaPlus } from 'react-icons/fa';
import OrderItem from './OrderItem';

const TableManager = ({ 
  tables, 
  activeTableId, 
  setActiveTableId, 
  onCheckout, 
  onIncrease, 
  onDecrease, 
  onRemove,
  calculateTotal,
  showNewTableInput,
  setShowNewTableInput,
  newTableNumber,
  setNewTableNumber,
  onCreateTable
}) => {
  const tableIds = Object.keys(tables).sort((a, b) => {
    const numA = parseInt(tables[a].tableNumber);
    const numB = parseInt(tables[b].tableNumber);
    return numA - numB;
  });

  return (
    <div>
      <h5 className="mb-3">🍽️ Aktif Masalar</h5>
      
      {tableIds.length === 0 && !showNewTableInput && (
        <Alert variant="info">
          Henüz masa yok. Yeni masa oluşturun.
        </Alert>
      )}

      {/* Masa Listesi */}
      <div className="mb-3" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
        {tableIds.map(tableId => {
          const table = tables[tableId];
          const total = calculateTotal(tableId);
          const isActive = activeTableId === tableId;

          return (
            <Card 
              key={tableId} 
              className={`mb-3 shadow-sm ${isActive ? 'border-primary' : ''}`}
              style={{ cursor: 'pointer' }}
            >
              <Card.Header 
                className={isActive ? 'bg-primary text-white' : 'bg-light'}
                onClick={() => setActiveTableId(tableId)}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <strong>🍽️ Masa {table.tableNumber}</strong>
                  <div>
                    <Badge bg={isActive ? 'light' : 'primary'} text={isActive ? 'primary' : 'white'}>
                      {table.orders.length} Ürün
                    </Badge>
                    <Badge bg="success" className="ms-2">
                      ₺{total.toFixed(2)}
                    </Badge>
                  </div>
                </div>
              </Card.Header>
              
              {isActive && table.orders.length > 0 && (
                <Card.Body className="p-0">
                  <ListGroup variant="flush" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {table.orders.map((item) => (
                      <OrderItem
                        key={item.productId}
                        orderItem={item}
                        onIncrease={() => onIncrease(tableId, item.productId)}
                        onDecrease={() => onDecrease(tableId, item.productId)}
                        onRemove={() => onRemove(tableId, item.productId)}
                      />
                    ))}
                  </ListGroup>
                  <div className="p-3 bg-light border-top">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="mb-0">Toplam:</h5>
                      <h4 className="mb-0 text-success">₺{total.toFixed(2)}</h4>
                    </div>
                    <div className="d-grid">
                      <Button variant="success" size="lg" onClick={() => onCheckout(tableId)}>
                        <FaCheckCircle /> Ödeme Al ve Kapat
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              )}
            </Card>
          );
        })}
      </div>

      {/* Yeni Masa Oluştur */}
      {showNewTableInput ? (
        <Card className="shadow-sm">
          <Card.Body>
            <Form.Group>
              <Form.Label>Yeni Masa Numarası</Form.Label>
              <InputGroup>
                <Form.Control
                  type="text"
                  placeholder="Örn: 5"
                  value={newTableNumber}
                  onChange={(e) => setNewTableNumber(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && onCreateTable()}
                  autoFocus
                />
                <Button variant="success" onClick={onCreateTable}>
                  <FaPlus /> Oluştur
                </Button>
                <Button variant="secondary" onClick={() => setShowNewTableInput(false)}>
                  İptal
                </Button>
              </InputGroup>
            </Form.Group>
          </Card.Body>
        </Card>
      ) : (
        <div className="d-grid">
          <Button 
            variant="outline-primary" 
            size="lg" 
            onClick={() => setShowNewTableInput(true)}
          >
            <FaPlus /> Yeni Masa Aç
          </Button>
        </div>
      )}
    </div>
  );
};

export default TableManager;
