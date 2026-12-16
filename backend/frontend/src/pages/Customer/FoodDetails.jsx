import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Button, Form } from 'react-bootstrap';
import { foodService, cartService } from '../../services/api';

export default function FoodDetails() {
  const { id } = useParams();
  const [food, setFood] = React.useState(null);
  const [quantity, setQuantity] = React.useState(1);

  React.useEffect(() => {
    foodService.detail(id).then((res) => setFood(res.data)).catch(() => {});
  }, [id]);

  const addToCart = () => {
    cartService.add({ food_item: parseInt(id), quantity }).then(() => {
      window.location.href = '/cart';
    });
  };

  if (!food) return <div className="text-center py-5">Loading...</div>;

  return (
    <div>
      <h1 className="mb-4">{food.name}</h1>
      <Card>
        {food.image && <Card.Img src={food.image} />}
        <Card.Body>
          <Card.Text>{food.description}</Card.Text>
          <h3>${food.price}</h3>
          <Form.Group>
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min="1"
            />
          </Form.Group>
          <Button onClick={addToCart} variant="primary" className="mt-3">
            Add to Cart
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}
