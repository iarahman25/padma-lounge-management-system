import React from 'react';
import { Card, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { orderService, paymentService } from '../../services/api';

export default function Checkout() {
  const [order, setOrder] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    orderService
      .place()
      .then((res) => setOrder(res.data))
      .catch((err) => setError(err.response?.data?.error || 'Failed to place order'));
  }, []);

  const pay = () => {
    setLoading(true);
    paymentService
      .create({
        order: order.id,
        payment_method: 'card',
        amount: order.total_amount,
      })
      .then(() => {
        window.location.href = '/orders';
      })
      .catch((err) => {
        setError(err.response?.data?.error || 'Payment failed');
        setLoading(false);
      });
  };

  if (loading) return <div className="text-center py-5">Processing payment...</div>;
  if (!order) return <div className="text-center py-5">Loading order...</div>;

  return (
    <div>
      <h1 className="mb-4">Checkout</h1>
      {error && <Alert danger>{error}</Alert>}
      <Card>
        <Card.Body>
          <Card.Title>Order #{order.order_number}</Card.Title>
          <Card.Text>Total: ${order.total_amount}</Card.Text>
          <Button onClick={pay} variant="primary" className="mt-3">
            Pay Now
          </Button>
          <Button as={Link} to="/cart" variant="outline-secondary" className="mt-2">
            Back to Cart
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}
