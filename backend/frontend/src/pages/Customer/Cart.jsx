import React from 'react';
import { Table, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { cartService, orderService, paymentService } from '../../services/api';

export default function Cart() {
  const [cart, setCart] = React.useState(null);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    cartService.get().then((res) => setCart(res.data)).catch(() => {});
  }, []);

  const checkout = () => {
    orderService
      .place()
      .then((res) => {
        return paymentService.create({
          order: res.data.id,
          payment_method: 'card',
          amount: res.data.total_amount,
        });
      })
      .then(() => {
        window.location.href = '/orders';
      })
      .catch((err) => setError(err.response?.data?.error || 'Checkout failed'));
  };

  if (!cart) return <div className="text-center py-5">Loading...</div>;

  return (
    <div>
      <h1 className="mb-4">Shopping Cart</h1>
      {error && <Alert danger>{error}</Alert>}
      {cart.item_count === 0 ? (
        <div className="text-center py-5">
          <p>Your cart is empty.</p>
          <Button as={Link} to="/menu" variant="primary">
            Browse Menu
          </Button>
        </div>
      ) : (
        <>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.food_item.name}</td>
                  <td>${item.food_item.price}</td>
                  <td>{item.quantity}</td>
                  <td>${item.subtotal}</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => cartService.remove(item.id)}
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <div className="d-flex justify-content-between mt-4">
            <h3>Total: ${cart.total_price}</h3>
            <Button
              onClick={checkout}
              variant="success"
              disabled={cart.item_count === 0}
            >
              Checkout
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
