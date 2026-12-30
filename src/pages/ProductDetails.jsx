import { useEffect, useState } from "react";
// Allows the component to read values from the URL.
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
// Imports Bootstrap Components
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";

function ProductDetails() {

  // Reads the product id dynamically
  const { id } = useParams();

  // Navigate between pages
  const navigate = useNavigate();

  // After the API call, it would output data
  const [product, setProduct] = useState(null);

  // Track loading status
  const [loading, setLoading] = useState(true);

  // Store error messages
  const [error, setError] = useState("");

  // Runs code after the component renders. Used here to fetch product information from the API.
  useEffect(() => {

    let isMounted = true;

    async function fetchProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        // Retrieve locally added products
        const savedProducts =
          JSON.parse(localStorage.getItem("localProducts")) || [];

        // Check whether the product was added locally
        const localProduct = savedProducts.find(
          (item) => String(item.id) === id
        );

        if (localProduct) {
          if (isMounted) {
            setProduct(localProduct);
          }
          return;
        }

        // Retrieve previously edited API products
        const updatedProducts =
          JSON.parse(localStorage.getItem("updatedProducts")) || [];

        const updatedProduct = updatedProducts.find(
          (item) => String(item.id) === id
        );

        if (updatedProduct) {
          if (isMounted) {
            setProduct(updatedProduct);
          }
          return;
        }

        // Retrieve original product from FakeStoreAPI
        const response = await api.get(`/products/${id}`);

        if (isMounted) {
          setProduct(response.data);
        }

      } catch (error) {
        console.error("Error loading product:", error);

        if (isMounted) {
          setError("Unable to load product details. Please try again.");
        }

      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Display loading indicator
  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p className="mt-3">Loading product...</p>
      </Container>
    );
  }

  // Display error message
  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">
          {error}
        </Alert>

        <Button
          variant="success"
          onClick={() => navigate("/products")}
        >
          Back to Products
        </Button>
      </Container>
    );
  }

  // Handle missing products
  if (!product) {
    return (
      <Container className="mt-4">
        <Alert variant="warning">
          Product not found.
        </Alert>

        <Button
          variant="success"
          onClick={() => navigate("/products")}
        >
          Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Button
        variant="outline-success"
        className="mb-3"
        onClick={() => navigate("/products")}
      >
        Back to Products
      </Button>

      <Card className="shadow-sm">
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.title}
          style={{
            height: "400px",
            objectFit: "contain",
            padding: "20px"
          }}
        />

        <Card.Body>
          <Card.Title className="text-dark fw-bold">
            {product.title}
          </Card.Title>

          <Card.Text>
            {product.description}
          </Card.Text>

          <Card.Text>
            <strong>Category:</strong>{" "}
            {product.category}
          </Card.Text>

          <Card.Text className="fw-bold">
            Price: ${Number(product.price).toFixed(2)}
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default ProductDetails;

// ProductDetails.jsx displays information about a single product by 
// reading the product ID from the URL using React Router, fetching 
// that product from the FakeStore API with Axios, and storing the 
// response using React state. It includes loading handling, 
// responsive Bootstrap styling, and dynamically displays the product 
// image, title, description, category, and price once the data is 
// available.