import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

const ProductCard = ({ product, onAddToOrder, onEdit, onDelete }) => {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text className="h5 text-success">₺{product.price.toFixed(2)}</Card.Text>
        <div className="d-grid gap-2">
          <Button variant="primary" size="sm" onClick={() => onAddToOrder(product)}>
            <FaPlus /> Siparişe Ekle
          </Button>
          <div className="d-flex gap-2">
            <Button variant="warning" size="sm" className="flex-fill" onClick={() => onEdit(product)}>
              <FaEdit /> Düzenle
            </Button>
            <Button variant="danger" size="sm" className="flex-fill" onClick={() => onDelete(product)}>
              <FaTrash /> Sil
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
