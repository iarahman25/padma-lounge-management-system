import React from 'react';
import { Card, Row, Col, Table } from 'react-bootstrap';
import { dashboardService } from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = React.useState(null);

  React.useEffect(() => {
    dashboardService.stats().then((res) => setStats(res.data)).catch(() => {});
  }, []);

  if (!stats) return <div className="text-center py-5">Loading...</div>;

  return (
    <div>
      <h1 className="mb-4">Admin Dashboard</h1>
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card bg="primary" text="white">
            <Card.Body>
              <Card.Title>Total Items</Card.Title>
              <Card.Text>{stats.total_items}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card bg="info" text="white">
            <Card.Body>
              <Card.Title>Categories</Card.Title>
              <Card.Text>{stats.total_categories}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card bg="success" text="white">
            <Card.Body>
              <Card.Title>Customers</Card.Title>
              <Card.Text>{stats.total_customers}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card bg="warning" text="dark">
            <Card.Body>
              <Card.Title>Total Orders</Card.Title>
              <Card.Text>{stats.total_orders}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row className="mb-4">
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Today's Orders</Card.Title>
              <Card.Text>{stats.todays_orders}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Total Sales</Card.Title>
              <Card.Text>${stats.total_sales}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <h3 className="mt-4">Recent Orders</h3>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Order #</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {stats.recent_orders.map((o) => (
            <tr key={o.order_number}>
              <td>{o.order_number}</td>
              <td>{o.customer}</td>
              <td>${o.total_amount}</td>
              <td>{o.status}</td>
              <td>{new Date(o.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
