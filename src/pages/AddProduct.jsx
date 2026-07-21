import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";

function AddProduct() {

  const navigate = useNavigate();

  // Product State: This stores the entire form. 
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: ""
  });

  // Handling Input Changes
  function handleChange(event) {

    setProduct({
      // The Spread Operator: keep everything already exists. 
      ...product,
      [event.target.name]: event.target.value
    });

  }


  function handleSubmit(event) {

    event.preventDefault();

    // POST Request: This is equivalent to POST linking to products
    api.post("/products", product)
      .then((response) => {

        console.log(response.data);

        // Redirect: takes the user back to the products page
        navigate("/products");

      })
      .catch((error) => {

        console.log(error);

      });

  }


  return (

    <Container className="mt-4">

      <h1>Add Product</h1>


      <Form onSubmit={handleSubmit}>


        <Form.Group className="mb-3">

          <Form.Label>
            Title
          </Form.Label>

          <Form.Control
            name="title"
            value={product.title}
            onChange={handleChange}
          />

        </Form.Group>



        <Form.Group className="mb-3">

          <Form.Label>
            Price
          </Form.Label>

          <Form.Control
            name="price"
            value={product.price}
            onChange={handleChange}
          />

        </Form.Group>



        <Form.Group className="mb-3">

          <Form.Label>
            Description
          </Form.Label>

          <Form.Control
            name="description"
            value={product.description}
            onChange={handleChange}
          />

        </Form.Group>



        <Form.Group className="mb-3">

          <Form.Label>
            Category
          </Form.Label>

          <Form.Control
            name="category"
            value={product.category}
            onChange={handleChange}
          />

        </Form.Group>



        <Form.Group className="mb-3">

          <Form.Label>
            Image URL
          </Form.Label>

          <Form.Control
            name="image"
            value={product.image}
            onChange={handleChange}
          />

        </Form.Group>



        <Button type="submit">
          Add Product
        </Button>


      </Form>

    </Container>

  );
}

export default AddProduct;