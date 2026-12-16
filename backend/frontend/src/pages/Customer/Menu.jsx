import React from 'react';
import { Card, Row, Col, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { foodService } from '../../services/api';

export default function MenuPage() {
  const [foods, setFoods] = React.useState([]);

  React.useEffect(() => {
    foodService.list().then((res) => setFoods(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="mb-4">Menu</h1>
      <Row className="mt-4">
        {foods.map((food) => (
          <Col key={food.id} md={4} className="mb-4">
            <Card>
              {food.image && <Card.Img src={food.image} />}
              <Card.Body>
                <Card.Title>{food.name}</Card.Title>
                <Card.Text>{food.description}</Card.Text>
                <div className="d-flex justify-content-between align-items-center">
                  <span>${food.price}</span>
                  <Badge bg="primary">{food.is_available ? 'Available' : 'Unavailable'}</Badge>
                </div>
                <Button as={Link} to={`/menu/${food.id}`} variant="primary">
                  View Details
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
