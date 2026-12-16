import React from 'react';
import { Table, Button, Form, Alert, Modal } from 'react-bootstrap';
import { categoryService } from '../../services/api';

export default function CategoryMgmt() {
  const [categories, setCategories] = React.useState([]);
  const [showModal, setShowModal] = React.useState(false);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState({ name: '', description: '' });
  const [error, setError] = React.useState(null);
  const [success, setSuccess] = React.useState(null);

  React.useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    categoryService.list().then((res) => setCategories(res.data)).catch(() => {});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      categoryService.update(editing, form).then(() => {
        setSuccess('Category updated');
        setShowModal(false);
        loadCategories();
      }).catch((err) => setError(err.response?.data?.name?.[0] || 'Update failed'));
    } else {
      categoryService.create(form).then(() => {
        setSuccess('Category created');
        setShowModal(false);
        loadCategories();
      }).catch((err) => setError(err.response?.data?.name?.[0] || 'Create failed'));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this category?')) {
      categoryService.delete(id).then(() => loadCategories());
    }
  };

  return (
    <div>
      <h1 className="mb-4">Category Management</h1>
      {error && <Alert danger>{error}</Alert>}
      {success && <Alert success>{success}</Alert>}
      <Button onClick={() => { setEditing(null); setForm({ name: '', description: '' }); setShowModal(true); }} variant="primary" className="mb-3">
        Add Category
      </Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.name}</td>
              <td>{cat.description}</td>
              <td>
                <Button onClick={() => { setEditing(cat.id); setForm({ name: cat.name, description: cat.description || '' }); setShowModal(true); }} variant="outline-primary" size="sm">Edit</Button>
                <Button onClick={() => handleDelete(cat.id)} variant="danger" size="sm">Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit' : 'Add'} Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group>
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Description</Form.Label>
              <Form.Control type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </Form.Group>
            <Button type="submit" variant="primary">{editing ? 'Update' : 'Create'}</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
