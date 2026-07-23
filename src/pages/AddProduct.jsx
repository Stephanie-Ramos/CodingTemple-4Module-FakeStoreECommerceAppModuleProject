// In this file, it stores the product form data: title, price, description, category, image
import { useState } from "react";
// Allows the component to programmatically change pages.
import { useNavigate } from "react-router-dom";
// Allows this component to communicate with FakeStore API.
import api from "../services/api";
import Container from "react-bootstrap/Container";
import ProductForm from "../components/ProductForm";

function AddProduct() {
  // Creates a navigation function using React Router.
  const navigate = useNavigate();

  // Product State: It stores all the information entered into the form.
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: ""
  });

  // Creates a function that runs when the user submits the form.
  function handleSubmit(event) {
    // Normally, HTML forms refresh the page after submission. This line prevents the refresh.
    event.preventDefault();

    // POST Request: This is equivalent to POST linking to products
    api.post("/products", product)
      // Handle Successful Response
      .then((response) => {
        // Prints the API response in the browser console.
        console.log(response.data);

        // Redirect user: takes the user back to the products page After successfully adding a product:
        navigate("/products");

      })
      // Handle Errors
      .catch((error) => {

        console.log(error);

      });

  }


  return (
    // Bootstrap Container: Creates a responsive page container.
    <Container className="mt-4">
      <h1>Add Product</h1>
      {/* Reusable Product Form */}
      <ProductForm
        // Pass Product Data
        product={product}
        // Pass State Update Function
        setProduct={setProduct}
        // Pass Submit Function
        handleSubmit={handleSubmit}
      />
    </Container>
  );
}

export default AddProduct;

// AddProduct.jsx manages the process of creating a new product. 
// It stores form data using useState, passes that data to a 
// reusable ProductForm component, sends a POST request to the 
// FakeStore API using Axios, and redirects the user back to the 
// Products page after successfully adding a product.