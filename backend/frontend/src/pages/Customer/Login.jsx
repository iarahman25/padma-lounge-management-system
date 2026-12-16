import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Alert } from 'react-bootstrap';
import { authService } from '../../services/api';

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = React.useState(null);
  const [form, setForm] = React.useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    authService
      .login(form)
      .then((res) => {
        localStorage.setItem('access_token', res.data.tokens.access);
        localStorage.setItem('refresh_token', res.data.tokens.refresh);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/');
      })
      .catch((err) => setError(err.response?.data?.detail || 'Login failed'));
  };

  return (
    <div>
      <h1 className="mb-4">Login</h1>
      {error && <Alert danger>{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </Form.Group>
        <Button type="submit" variant="primary" className="mt-3">
          Login
        </Button>
      </Form>
      <p className="mt-3">
        Don't have an account? <a href="/register">Register</a>
      </p>
    </div>
  );
}
