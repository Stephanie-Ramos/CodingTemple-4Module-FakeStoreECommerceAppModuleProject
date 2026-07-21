import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Spinner from "react-bootstrap/Spinner";

function ProductDetails() {

  // Reads the product id dynamically
  const { id } = useParams();

  // After the API call, it would output data
  const [product, setProduct] = useState(null);


  useEffect(() => {
    // fetch one product
    api.get(`/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [id]);

  // Loading Check. This prevents errors. 
  // if the product is not null:
  // replace loading with a spinner
  if (!product) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p className="mt-2">Loading product...</p>
      </div>
    );
  }


  return (

    <Container className="mt-4">

      <Card>

        <Card.Img
          variant="top"
          src={product.image}
          style={{
            height: "400px",
            objectFit: "contain"
          }}
        />

        <Card.Body>

          <Card.Title>
            {product.title}
          </Card.Title>


          <Card.Text>
            {product.description}
          </Card.Text>


          <Card.Text>
            <strong>
              Category:
            </strong>{" "}
            {product.category}
          </Card.Text>


          <Card.Text>
            <strong>
              Price:
            </strong>{" "}
            ${product.price}
          </Card.Text>


        </Card.Body>

      </Card>

    </Container>

  );
}

export default ProductDetails;