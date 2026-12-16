import React from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function CustomerMgmt() {
  return (
    <div>
      <h1 className="mb-4">Customer Management</h1>
      <p className="text-muted">Customer management comes from the Django admin panel at /admin/.</p>
      <p>Registered customers can be managed through the Django admin interface.</p>
      <Button as={Link} to="/admin" variant="primary">Open Django Admin</Button>
    </div>
  );
}
