import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Row, Col, Button } from 'react-bootstrap';
import { foodService } from '../../services/api';

export default function Home() {
  const [foods, setFoods] = React.useState([]);

  React.useEffect(() => {
    foodService.list().then((res) => setFoods(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="mb-4">Welcome to Padma Lounge</h1>
      <p className="lead">Fresh, delicious food made with love.</p>
      <Row className="mt-4">
        {foods.map((food) => (
          <Col key={food.id} md={3} className="mb-4">
            <Card>
              {food.image && <Card.Img src={food.image} />}
              <Card.Body>
                <Card.Title>{food.name}</Card.Title>
                <Card.Text>${food.price}</Card.Text>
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
