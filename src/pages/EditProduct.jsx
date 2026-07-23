import { useEffect, useState } from "react";
// Import React Router Hooks
import { useNavigate, useParams } from "react-router-dom";
// Import Bootstrap Container
import Container from "react-bootstrap/Container";
// Import API Service
import api from "../services/api";
// Import Reusable Product Form
import ProductForm from "../components/ProductForm";

function EditProduct() {
  // Extracts the product ID from the URL.
  const { id } = useParams();
  // Creates a function that can change pages.
  const navigate = useNavigate();
  // It stores all the information about the product being edited.
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: ""
  });
  // Fetch Existing Product
  useEffect(() => {
    // GET Request
    api
      .get(`/products/${id}`)
      // Successful Response
      .then((response) => {
        // Store Product Data
        setProduct(response.data);
      })
      // Runs if the API request fails.
      .catch((error) => {
        console.log(error);
      });
  // Runs when the page first loads. Runs again if the product ID changes.
  }, [id]);

  // Submit Function
  function handleSubmit(event) {
    // Prevent Page Refresh
    event.preventDefault();
    // PUT Request
    api
      .put(`/products/${id}`, product)
      // Successful Update: Runs after the API accepts the update.
      .then((response) => {
        console.log(response.data);
        // Redirect After Editing
        navigate("/products");
      })
      // PUT Error Handling
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    // Creates a responsive layout container.
    <Container className="mt-4">
      <h1>Edit Product</h1>
      {/* Reusable Product Form: Uses the same form component used by Add Product. */}
      <ProductForm
        product={product}
        setProduct={setProduct}
        handleSubmit={handleSubmit}
      />
    </Container>
  );
}

export default EditProduct;

// EditProduct.jsx allows users to update existing products by retrieving 
// the product ID from the URL, fetching the current product data with 
// Axios, displaying the information in a reusable ProductForm component, 
// and sending a PUT request to update the product. After a successful 
// update, the user is redirected back to the Products page.