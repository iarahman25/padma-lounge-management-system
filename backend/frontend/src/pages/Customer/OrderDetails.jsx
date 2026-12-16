import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Table, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { orderService } from '../../services/api';

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = React.useState(null);

  React.useEffect(() => {
    orderService.detail(id).then((res) => setOrder(res.data)).catch(() => {});
  }, [id]);

  if (!order) return <div className="text-center py-5">Loading...</div>;

  return (
    <div>
      <h1 className="mb-4">Order #{order.order_number}</h1>
      <Card>
        <Card.Body>
          <Card.Text>Status: {order.status}</Card.Text>
          <Card.Text>Total: ${order.total_amount}</Card.Text>
          <Card.Text>Date: {new Date(order.created_at).toLocaleString()}</Card.Text>
        </Card.Body>
      </Card>
      <h3 className="mt-4">Items</h3>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Item</th>
            <th>Unit Price</th>
            <th>Qty</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.id}>
              <td>{item.food_name}</td>
              <td>${item.unit_price}</td>
              <td>{item.quantity}</td>
              <td>${item.subtotal}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Button as={Link} to="/orders" variant="secondary">
        Back to Orders
      </Button>
    </div>
  );
}
