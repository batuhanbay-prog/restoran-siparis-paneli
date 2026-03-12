import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Navbar, Modal, Form, Button, Alert } from 'react-bootstrap';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from './firebase/config';
import MenuList from './components/MenuList';
import TableManager from './components/TableManager';
import AddProductForm from './components/AddProductForm';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [tables, setTables] = useState({});
  const [activeTableId, setActiveTableId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editCategory, setEditCategory] = useState('Yemek');
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showNoTableModal, setShowNoTableModal] = useState(false);
  
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  
  const [newTableNumber, setNewTableNumber] = useState('');
  const [showNewTableInput, setShowNewTableInput] = useState(false);

  useEffect(() => {
    const savedTables = localStorage.getItem('restaurantTables');
    
    if (!savedTables) {
      const initialTables = {};
      for (let i = 1; i <= 5; i++) {
        const tableId = `table-${i}`;
        initialTables[tableId] = {
          id: tableId,
          tableNumber: i.toString(),
          orders: [],
          createdAt: new Date().toISOString()
        };
      }
      setTables(initialTables);
      localStorage.setItem('restaurantTables', JSON.stringify(initialTables));
    } else {
      setTables(JSON.parse(savedTables));
    }
  }, []);

  useEffect(() => {
    if (Object.keys(tables).length > 0) {
      localStorage.setItem('restaurantTables', JSON.stringify(tables));
    }
  }, [tables]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'products'),
      (snapshot) => {
        const productsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productsData);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleAddProduct = async (productData) => {
    try {
      await addDoc(collection(db, 'products'), productData);
    } catch (error) {
      console.error('Ürün eklenirken hata:', error);
      alert('Ürün eklenirken hata oluştu!');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setEditName(product.name);
    setEditPrice(product.price.toString());
    setEditCategory(product.category || 'Yemek');
    setShowEditModal(true);
  };

  const handleUpdateProduct = async () => {
    if (!editName.trim() || !editPrice || parseFloat(editPrice) <= 0) {
      alert('Lütfen geçerli değerler girin!');
      return;
    }

    try {
      const productRef = doc(db, 'products', editingProduct.id);
      await updateDoc(productRef, {
        name: editName.trim(),
        price: parseFloat(editPrice),
        category: editCategory
      });
      setShowEditModal(false);
      setEditingProduct(null);
    } catch (error) {
      console.error('Ürün güncellenirken hata:', error);
      alert('Ürün güncellenirken hata oluştu!');
    }
  };

  const handleDeleteProduct = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    
    try {
      await deleteDoc(doc(db, 'products', productToDelete.id));
      
      // Silinen ürünü tüm masalardan çıkar
      const updatedTables = {};
      Object.keys(tables).forEach(tableId => {
        updatedTables[tableId] = {
          ...tables[tableId],
          orders: tables[tableId].orders.filter(item => item.productId !== productToDelete.id)
        };
      });
      setTables(updatedTables);
      
      setShowDeleteModal(false);
      setProductToDelete(null);
      showSuccess('Ürün başarıyla silindi!');
    } catch (error) {
      console.error('Ürün silinirken hata:', error);
      alert('Ürün silinirken hata oluştu!');
    }
  };

  const handleCreateTable = () => {
    if (!newTableNumber.trim()) {
      alert('Masa numarası giriniz!');
      return;
    }
    
    const tableId = `table-${Date.now()}`;
    setTables({
      ...tables,
      [tableId]: {
        id: tableId,
        tableNumber: newTableNumber.trim(),
        orders: [],
        createdAt: new Date().toISOString()
      }
    });
    
    setActiveTableId(tableId);
    setNewTableNumber('');
    setShowNewTableInput(false);
    showSuccess(`Masa ${newTableNumber} oluşturuldu!`);
  };

  const handleAddToOrder = (product) => {
    if (!activeTableId) {
      setShowNoTableModal(true);
      return;
    }
    
    const table = tables[activeTableId];
    const existingItem = table.orders.find(item => item.productId === product.id);
    
    if (existingItem) {
      setTables({
        ...tables,
        [activeTableId]: {
          ...table,
          orders: table.orders.map(item =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      });
    } else {
      setTables({
        ...tables,
        [activeTableId]: {
          ...table,
          orders: [...table.orders, {
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
          }]
        }
      });
    }
  };

  const handleIncreaseQuantity = (tableId, productId) => {
    const table = tables[tableId];
    setTables({
      ...tables,
      [tableId]: {
        ...table,
        orders: table.orders.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
    });
  };

  const handleDecreaseQuantity = (tableId, productId) => {
    const table = tables[tableId];
    const item = table.orders.find(item => item.productId === productId);
    
    if (item.quantity > 1) {
      setTables({
        ...tables,
        [tableId]: {
          ...table,
          orders: table.orders.map(item =>
            item.productId === productId
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
        }
      });
    } else {
      handleRemoveFromOrder(tableId, productId);
    }
  };

  const handleRemoveFromOrder = (tableId, productId) => {
    const table = tables[tableId];
    setTables({
      ...tables,
      [tableId]: {
        ...table,
        orders: table.orders.filter(item => item.productId !== productId)
      }
    });
  };

  const calculateTableTotal = (tableId) => {
    if (!tables[tableId]) return 0;
    return tables[tableId].orders.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = (tableId) => {
    const table = tables[tableId];
    if (!table || table.orders.length === 0) {
      alert('Sipariş boş!');
      return;
    }
    setActiveTableId(tableId);
    setShowCheckoutModal(true);
  };

  const confirmCheckout = () => {
    const table = tables[activeTableId];
    const totalAmount = calculateTableTotal(activeTableId);
    
    setTables({
      ...tables,
      [activeTableId]: {
        ...table,
        orders: []
      }
    });
    
    setActiveTableId(null);
    setShowCheckoutModal(false);
    showSuccess(`Masa ${table.tableNumber} - ₺${totalAmount.toFixed(2)} ödeme alındı! Masa temizlendi.`);
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setShowSuccessAlert(true);
    setTimeout(() => setShowSuccessAlert(false), 3000);
  };

  // Arama ve kategori filtreleme
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tümü' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="App">
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand className="fs-3">🍽️ Restoran Sipariş Paneli</Navbar.Brand>
        </Container>
      </Navbar>

      <Container>
        {showSuccessAlert && (
          <Alert variant="success" dismissible onClose={() => setShowSuccessAlert(false)} className="mb-3">
            <strong>✓</strong> {successMessage}
          </Alert>
        )}
        
        <Row>
          <Col md={8}>
            <AddProductForm onAddProduct={handleAddProduct} />
            <h4 className="mb-3">Menü</h4>
            <MenuList
              products={filteredProducts}
              onAddToOrder={handleAddToOrder}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </Col>
          <Col md={4}>
            <TableManager
              tables={tables}
              activeTableId={activeTableId}
              setActiveTableId={setActiveTableId}
              onCheckout={handleCheckout}
              onIncrease={handleIncreaseQuantity}
              onDecrease={handleDecreaseQuantity}
              onRemove={handleRemoveFromOrder}
              calculateTotal={calculateTableTotal}
              showNewTableInput={showNewTableInput}
              setShowNewTableInput={setShowNewTableInput}
              newTableNumber={newTableNumber}
              setNewTableNumber={setNewTableNumber}
              onCreateTable={handleCreateTable}
            />
          </Col>
        </Row>
      </Container>

      {/* Düzenleme Modalı */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Ürün Düzenle</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Ürün Adı</Form.Label>
              <Form.Control
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Fiyat (₺)</Form.Label>
              <Form.Control
                type="number"
                step="0.01"
                min="0"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Kategori</Form.Label>
              <Form.Select value={editCategory} onChange={(e) => setEditCategory(e.target.value)}>
                <option value="Yemek">🍕 Yemek</option>
                <option value="İçecek">🥤 İçecek</option>
                <option value="Tatlı">🍰 Tatlı</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            İptal
          </Button>
          <Button variant="primary" onClick={handleUpdateProduct}>
            Güncelle
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Silme Onay Modalı */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>⚠️ Ürün Sil</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-2">
            <strong>{productToDelete?.name}</strong> ürününü silmek istediğinize emin misiniz?
          </p>
          <p className="text-muted small mb-0">
            Bu işlem geri alınamaz.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            İptal
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Evet, Sil
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Ödeme Onay Modalı */}
      <Modal show={showCheckoutModal} onHide={() => setShowCheckoutModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>💰 Ödeme Onayı</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {activeTableId && tables[activeTableId] && (
            <>
              <h5 className="mb-3">🍽️ Masa {tables[activeTableId].tableNumber}</h5>
              <h2 className="text-success mb-4">₺{calculateTableTotal(activeTableId).toFixed(2)}</h2>
              <p className="mb-0">Ödeme alınacak ve masa kapatılacak.</p>
              <p className="text-muted">Onaylıyor musunuz?</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCheckoutModal(false)}>
            İptal
          </Button>
          <Button variant="success" onClick={confirmCheckout}>
            Ödemeyi Onayla
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Masa Seçilmedi Uyarı Modalı */}
      <Modal show={showNoTableModal} onHide={() => setShowNoTableModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>⚠️ Masa Seçilmedi</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          <p className="mb-3">Lütfen önce bir masa seçin veya oluşturun!</p>
          <p className="text-muted small">Sağ panelden bir masaya tıklayın veya yeni masa ekleyin.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => setShowNoTableModal(false)}>
            Tamam
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default App;
