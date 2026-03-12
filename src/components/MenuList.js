import React from 'react';
import { Row, Col, Form, Button, ButtonGroup, Alert } from 'react-bootstrap';
import ProductCard from './ProductCard';

const MenuList = ({ products, onAddToOrder, onEdit, onDelete, searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) => {
  return (
    <div>
      {/* Kategori Butonları */}
      <ButtonGroup className="mb-3 d-flex flex-wrap gap-2">
        <Button 
          variant={selectedCategory === 'Tümü' ? 'primary' : 'outline-primary'}
          onClick={() => setSelectedCategory('Tümü')}
          size="sm"
        >
          Tümü
        </Button>
        <Button 
          variant={selectedCategory === 'Yemek' ? 'primary' : 'outline-primary'}
          onClick={() => setSelectedCategory('Yemek')}
          size="sm"
        >
          🍕 Yemek
        </Button>
        <Button 
          variant={selectedCategory === 'İçecek' ? 'primary' : 'outline-primary'}
          onClick={() => setSelectedCategory('İçecek')}
          size="sm"
        >
          🥤 İçecek
        </Button>
        <Button 
          variant={selectedCategory === 'Tatlı' ? 'primary' : 'outline-primary'}
          onClick={() => setSelectedCategory('Tatlı')}
          size="sm"
        >
          🍰 Tatlı
        </Button>
      </ButtonGroup>

      {/* Arama Kutusu */}
      <Form.Group className="mb-3">
        <Form.Control
          type="text"
          placeholder="🔍 Ürün ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Form.Group>

      {/* Ürün Listesi */}
      {products.length === 0 ? (
        <Alert variant="info">
          {searchTerm || selectedCategory !== 'Tümü' 
            ? 'Arama kriterlerine uygun ürün bulunamadı.'
            : 'Henüz menüde ürün yok. Lütfen yeni ürün ekleyin.'}
        </Alert>
      ) : (
        <Row>
          {products.map((product) => (
            <Col md={4} key={product.id}>
              <ProductCard
                product={product}
                onAddToOrder={onAddToOrder}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default MenuList;
