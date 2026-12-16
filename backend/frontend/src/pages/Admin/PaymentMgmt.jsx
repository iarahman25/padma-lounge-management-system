import React from 'react';
import { Table } from 'react-bootstrap';
import { paymentService } from '../../services/api';

export default function PaymentMgmt() {
  const [payments, setPayments] = React.useState([]);

  React.useEffect(() => {
    paymentService.list().then((res) => setPayments(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="mb-4">Payment Management</h1>
      {payments.length === 0 ? (
        <p>No payments found.</p>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Method</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Transaction ID</th>
              <th>Paid At</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>{p.order_number}</td>
                <td>{p.customer_email}</td>
                <td>{p.payment_method}</td>
                <td>${p.amount}</td>
                <td>{p.status}</td>
                <td>{p.transaction_id}</td>
                <td>{p.paid_at ? new Date(p.paid_at).toLocaleString() : '-'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}
