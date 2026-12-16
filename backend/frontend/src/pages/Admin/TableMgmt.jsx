import React from 'react';
import { Table, Button, Form, Alert, Modal } from 'react-bootstrap';
import { tableService } from '../../services/api';

export default function TableMgmt() {
  const [tables, setTables] = React.useState([]);
  const [showModal, setShowModal] = React.useState(false);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState({ table_number: '', seating_capacity: 4, status: 'available' });
  const [error, setError] = React.useState(null);
  const [success, setSuccess] = React.useState(null);

  React.useEffect(() => {
    loadTables();
  }, []);

  const loadTables = () => {
    tableService.list().then((res) => setTables(res.data)).catch(() => {});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, table_number: parseInt(form.table_number), seating_capacity: parseInt(form.seating_capacity) };
    if (editing) {
      tableService.update(editing, data).then(() => {
        setSuccess('Table updated');
        setShowModal(false);
        loadTables();
      }).catch((err) => setError('Update failed'));
    } else {
      tableService.create(data).then(() => {
        setSuccess('Table created');
        setShowModal(false);
        loadTables();
      }).catch((err) => setError('Create failed'));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this table?')) {
      tableService.delete(id).then(() => loadTables());
    }
  };

  return (
    <div>
      <h1 className="mb-4">Table Management</h1>
      {error && <Alert danger>{error}</Alert>}
      {success && <Alert success>{success}</Alert>}
      <Button onClick={() => { setEditing(null); setForm({ table_number: '', seating_capacity: 4, status: 'available' }); setShowModal(true); }} variant="primary" className="mb-3">
        Add Table
      </Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Table #</th>
            <th>Capacity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tables.map((t) => (
            <tr key={t.id}>
              <td>{t.table_number}</td>
              <td>{t.seating_capacity}</td>
              <td>{t.status}</td>
              <td>
                <Button onClick={() => { setEditing(t.id); setForm({ ...t }); setShowModal(true); }} variant="outline-primary" size="sm">Edit</Button>
                <Button onClick={() => handleDelete(t.id)} variant="danger" size="sm">Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit' : 'Add'} Table</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group>
              <Form.Label>Table Number</Form.Label>
              <Form.Control type="number" value={form.table_number} onChange={(e) => setForm({ ...form, table_number: e.target.value })} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Seating Capacity</Form.Label>
              <Form.Control type="number" value={form.seating_capacity} onChange={(e) => setForm({ ...form, seating_capacity: e.target.value })} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Status</Form.Label>
              <Form.Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} required>
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="occupied">Occupied</option>
              </Form.Select>
            </Form.Group>
            <Button type="submit" variant="primary">{editing ? 'Update' : 'Create'}</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
