import React from 'react';
import { Card } from 'react-bootstrap';
import { authService } from '../../services/api';

export default function Profile() {
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    authService
      .profile()
      .then((res) => setUser(res.data.user))
      .catch(() => {});
  }, []);

  if (!user) return <div className="text-center py-5">Loading...</div>;

  return (
    <div>
      <h1 className="mb-4">My Profile</h1>
      <Card>
        <Card.Body>
          <Card.Title>{user.username}</Card.Title>
          <Card.Text>Email: {user.email}</Card.Text>
          <Card.Text>Role: {user.role}</Card.Text>
          {user.phone && <Card.Text>Phone: {user.phone}</Card.Text>}
          {user.address && <Card.Text>Address: {user.address}</Card.Text>}
        </Card.Body>
      </Card>
    </div>
  );
}
