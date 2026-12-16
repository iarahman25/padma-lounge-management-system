import React from 'react';
import { Table, Button, Form, Alert, Modal } from 'react-bootstrap';
import { foodService, categoryService } from '../../services/api';

export default function FoodMgmt() {
  const [foods, setFoods] = React.useState([]);
  const [categories, setCategories] = React.useState([]);
  const [showModal, setShowModal] = React.useState(false);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState({ name: '', description: '', category: '', price: '', is_available: true });
  const [error, setError] = React.useState(null);
  const [success, setSuccess] = React.useState(null);

  React.useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    foodService.list().then((res) => setFoods(res.data)).catch(() => {});
    categoryService.list().then((res) => setCategories(res.data)).catch(() => {});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, price: parseFloat(form.price) };
    if (editing) {
      foodService.update(editing, data).then(() => {
        setSuccess('Food updated');
        setShowModal(false);
        loadData();
      }).catch((err) => setError('Update failed'));
    } else {
      foodService.create(data).then(() => {
        setSuccess('Food created');
        setShowModal(false);
        loadData();
      }).catch((err) => setError('Create failed'));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this food item?')) {
      foodService.delete(id).then(() => loadData());
    }
  };

  return (
    <div>
      <h1 className="mb-4">Food Management</h1>
      {error && <Alert danger>{error}</Alert>}
      {success && <Alert success>{success}</Alert>}
      <Button onClick={() => { setEditing(null); setForm({ name: '', description: '', category: '', price: '', is_available: true }); setShowModal(true); }} variant="primary" className="mb-3">
        Add Food Item
      </Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {foods.map((food) => (
            <tr key={food.id}>
              <td>{food.name}</td>
              <td>{food.category_name || food.category}</td>
              <td>${food.price}</td>
              <td>{food.is_available ? 'Yes' : 'No'}</td>
              <td>
                <Button onClick={() => { setEditing(food.id); setForm({ ...food, category: String(food.category) }); setShowModal(true); }} variant="outline-primary" size="sm">Edit</Button>
                <Button onClick={() => handleDelete(food.id)} variant="danger" size="sm">Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit' : 'Add'} Food Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group>
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Description</Form.Label>
              <Form.Control type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Category</Form.Label>
              <Form.Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
                {categories.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Available</Form.Label>
              <Form.Control type="checkbox" checked={form.is_available} onChange={(e) => setForm({ ...form, is_available: e.target.checked })} />
            </Form.Group>
            <Button type="submit" variant="primary">{editing ? 'Update' : 'Create'}</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
