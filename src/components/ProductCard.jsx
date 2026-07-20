import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

// This recieves information from another component: Give me one product, and I will display it. 
function ProductCard({ product }) {

  return (
    <Card style={{ width: "18rem" }}>

      <Card.Img
        variant="top"
        src={product.image}
        style={{ height: "250px", objectFit: "contain" }}
      />

      <Card.Body>

        <Card.Title>
          {product.title}
        </Card.Title>

        <Card.Text>
          ${product.price}
        </Card.Text>

        <Button 
          as={Link}
          to={`/product/${product.id}`}
          variant="primary"
        >
          View Details
        </Button>

      </Card.Body>

    </Card>
  );
}

export default ProductCard;