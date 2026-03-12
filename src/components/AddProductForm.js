import React, { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { FaPlusCircle } from 'react-icons/fa';

const AddProductForm = ({ onAddProduct }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Yemek');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('Ürün adı boş olamaz!');
      return;
    }
    
    if (!price || parseFloat(price) <= 0) {
      setError('Geçerli bir fiyat giriniz!');
      return;
    }

    onAddProduct({ name: name.trim(), price: parseFloat(price), category: category });
    setName('');
    setPrice('');
    setCategory('Yemek');
    setError('');
  };

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Header className="bg-success text-white">
        <h5 className="mb-0">Yeni Ürün Ekle</h5>
      </Card.Header>
      <Card.Body>
        {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Ürün Adı</Form.Label>
            <Form.Control
              type="text"
              placeholder="Örn: Hamburger"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Fiyat (₺)</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Örn: 45.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Kategori</Form.Label>
            <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Yemek">🍕 Yemek</option>
              <option value="İçecek">🥤 İçecek</option>
              <option value="Tatlı">🍰 Tatlı</option>
            </Form.Select>
          </Form.Group>
          <div className="d-grid">
            <Button variant="success" type="submit">
              <FaPlusCircle /> Ürün Ekle
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AddProductForm;
