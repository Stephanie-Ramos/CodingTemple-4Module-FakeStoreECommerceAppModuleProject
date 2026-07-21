import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";

function Products() {

  // useState stores the information in a box, setProducts updates the box
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // when the Products page opens, fetch the products
  useEffect(() => {

    // this sends: GET https://fakestoreapi.com/products
    api.get("/products")

      // The API sends back JSON data.
      .then((response) => {
        setProducts(response.data);
      })

      .catch((error) => {
        console.log(error);
        setError("Unable to load products. Please try again later.");
      })

      .finally(() => {
        setLoading(false);
      });
  }, []);


  function handleDelete(id) {

    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    api.delete(`/products/${id}`)

      .then(() => {
        // creates a new array and updates the screen immediately
        setProducts(
          products.filter((product) => product.id !== id)
        );
      })

      .catch((error) => {
        console.log(error);
        setError("Unable to delete product.");
      });

  }

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p className="mt-3">Loading products...</p>
      </div>
    );

  }

  return (

    <Container className="mt-4">
      <h1 className="mb-4">Products</h1>
      
      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}

      <Row>
        {products.map((product) => (
          <Col
            key={product.id}
            // small phones: 1 card per row 
            xs={12}
            // tables: 2 cards per row
            sm={6}
            // medium screens: 3 cards per row
            md={4}
            // large screens: 4 cards per row
            lg={3}
            className="mb-4"
          >
            <ProductCard
              product={product}
              onDelete={handleDelete}
            />

          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Products;