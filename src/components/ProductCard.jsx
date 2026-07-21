import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

// This recieves information from another component: Give me one product, and I will display it. 
function ProductCard({ product, onDelete }) {

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={product.image}
        style={{
          height: "250px",
          objectFit: "contain",
          padding: "20px"
        }}
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title
          style={{
            minHeight: "70px"
          }}
        >
          {product.title}
        </Card.Title>

        <Card.Text>
          ${product.price}
        </Card.Text>

        <div className="mt-auto">
          <Button
            as={Link}
            to={`/product/${product.id}`}
            variant="primary"
            className="me-2"
          >
            View
          </Button>

          <Button
            as={Link}
            to={`/edit/${product.id}`}
            variant="warning"
            className="me-2"
          >
            Edit
          </Button>

          <Button
            variant="danger"
            onClick={() => onDelete(product.id)}
          >
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;