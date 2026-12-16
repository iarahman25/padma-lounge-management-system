import React from 'react';
import { Table, Button, Form, Alert, Modal } from 'react-bootstrap';
import { orderService } from '../../services/api';

export default function OrderMgmt() {
  const [orders, setOrders] = React.useState([]);
  const [showModal, setShowModal] = React.useState(false);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState({ status: 'pending' });
  const [error, setError] = React.useState(null);
  const [success, setSuccess] = React.useState(null);

  React.useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    orderService.list().then((res) => setOrders(res.data)).catch(() => {});
  };

  const handleStatusUpdate = (e) => {
    e.preventDefault();
    orderService.updateStatus(editing, form).then(() => {
      setSuccess('Order status updated');
      setShowModal(false);
      loadOrders();
    }).catch((err) => setError('Update failed'));
  };

  return (
    <div>
      <h1 className="mb-4">Order Management</h1>
      {error && <Alert danger>{error}</Alert>}
      {success && <Alert success>{success}</Alert>}
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Order #</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.order_number}</td>
              <td>{order.customer_email}</td>
              <td>${order.total_amount}</td>
              <td>{order.status}</td>
              <td>{new Date(order.created_at).toLocaleDateString()}</td>
              <td>
                <Button onClick={() => { setEditing(order.id); setForm({ status: order.status }); setShowModal(true); }} variant="outline-primary" size="sm">Update Status</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Order Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleStatusUpdate}>
            <Form.Group>
              <Form.Label>Status</Form.Label>
              <Form.Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} required>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="preparing">Preparing</option>
                <option value="ready">Ready</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </Form.Select>
            </Form.Group>
            <Button type="submit" variant="primary">Update</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
