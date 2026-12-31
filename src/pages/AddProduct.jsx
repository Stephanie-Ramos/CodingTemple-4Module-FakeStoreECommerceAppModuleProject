// In this file, it stores the product form data: title, price, description, category, image
import { useState } from "react";
// Allows the component to programmatically change pages.
import { useNavigate } from "react-router-dom";
// Allows this component to communicate with FakeStore API.
import api from "../services/api";
import Container from "react-bootstrap/Container";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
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

  // Track the submission status
  const [submitting, setSubmitting] = useState(false);

  // Store error messages
  const [error, setError] = useState("");

  // Handle form submission 
  async function handleSubmit(event) {
    event.preventDefault();

    // Prevent duplicate submissions
    if (submitting) {
      return;
    }

    // Clear previous errors 
    setError("");

    // Start loading 
    setSubmitting(true);

    try {
      const response = await api.post("/products", product);

      // Create a local product with a unique ID
      const newProduct = {
        ...product,
        id: Date.now()
      };

      // Retrieve previously saved products
      const savedProducts =
        JSON.parse(localStorage.getItem("localProducts")) || [];

      // Add the new product to the saved products
      const updatedProducts = [...savedProducts, newProduct];

      // Save the updated products in localStorage
      localStorage.setItem(
        "localProducts",
        JSON.stringify(updatedProducts)
      );

      // Display API response in console
      console.log("Product added:", response.data);
      console.log("Product saved locally:", newProduct);

      // Redirect to Products page
      navigate("/products");

    } catch (error) {
      // Log error for debugging 
      console.error("Error adding product:", error);

      // Display error to the user
      setError(
        "Unable to add product. Please try again later."
      );
    } finally {

      // Stop loading regardless of success or failure
      setSubmitting(false);
    }
  }

  return (
    // Bootstrap Container: Creates a responsive page container.
    <Container className="mt-4">
      <h1 className="mb-4">Add Product</h1>

      {/* Display error message */}
      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}

      {/* Display loading message */}
      {submitting && (
        <Alert variant="info">
          <Spinner
            animation="border"
            size="sm"
            className="me-2"
          />
          Adding product...
        </Alert>
      )}
      
      {/* Reusable Product Form */}
      <ProductForm
        // Pass Product Data
        product={product}
        // Pass State Update Function
        setProduct={setProduct}
        // Pass Submit Function
        handleSubmit={handleSubmit}
        isSubmitting={submitting}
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