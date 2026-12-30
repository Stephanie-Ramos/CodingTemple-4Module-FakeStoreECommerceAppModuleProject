import { useEffect, useState } from "react";
// Import React Router Hooks
import { useNavigate, useParams } from "react-router-dom";
// Import Bootstrap Container
import Container from "react-bootstrap/Container";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import Button from "react-bootstrap/Button";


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

  // Track product loading 
  const [loading, setLoading] = useState(true);

  // Track form submission
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State error and success messages
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Retrieve the Product
  useEffect(() => {
    let isMounted = true;
    
    async function fetchProduct() {
      setLoading(true);
      setError("");

      try {
        // Check localStorage first
        const savedProducts = 
          JSON.parse(localStorage.getItem("localProducts")) || [];
        
        const localProduct = savedProducts.find(
          (item) => String(item.id) === id 
        );

        if (localProduct) {
          if (isMounted) {
            setProduct(localProduct);
          }
          return;
        }

        // Check whether an original API product was previously edited
        const updatedProducts =
          JSON.parse(localStorage.getItem("updatedProducts")) || [];

        const updatedProduct = updatedProducts.find(
          (item) => String(item.id) === id
        );

        // If an updated version exists, use it
        if (updatedProduct) {
          if (isMounted) {
            setProduct(updatedProduct);
          }
          return;
        }

        // Otherwise, retrieve the original product from FakeStoreAPI
        const response = await api.get(`/products/${id}`);

        if (isMounted) {
          setProduct(response.data);
        }

      } catch (error) {
        console.error("Error loading product:", error);

        if (isMounted) {
          setError("Unable to load this product. Please try again.");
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

  // Handle product updates
  async function handleSubmit(event) {
    event.preventDefault();

    // Prevent duplicate submissions
    if (isSubmitting) {
      return;
    }

    setError("");
    setSuccess("");
    setIsSubmitting(true);

    try {
      // Check whether this is a locally saved product
      const savedProducts =
        JSON.parse(localStorage.getItem("localProducts")) || [];

      const isLocalProduct = savedProducts.some(
        (item) => String(item.id) === id
      );

      if (isLocalProduct) {
        // Update the locally saved product
        const updatedProducts = savedProducts.map((item) =>
          String(item.id) === id ? { ...product, id: item.id } : item
        );

        localStorage.setItem(
          "localProducts",
          JSON.stringify(updatedProducts)
        );

      } else {
        // Update the product through FakeStoreAPI
        const response = await api.put(`/products/${id}`, product);

        console.log("Product updated:", response.data);

        // Retrieve previously edited API products
        const updatedProducts =
          JSON.parse(localStorage.getItem("updatedProducts")) || [];

        // Create the updated product
        const updatedProduct = {
          ...product,
          id: Number(id)
        };

        // Replace the existing saved version or add a new one
        const updatedList = [
          ...updatedProducts.filter(
            (item) => String(item.id) !== id
          ),
          updatedProduct
        ];

        // Save the updated product information
        localStorage.setItem(
          "updatedProducts",
          JSON.stringify(updatedList)
        );
      }

      setSuccess("Product updated successfully!");

    } catch (error) {
      console.error("Error updating product:", error);
      setError("Unable to update product. Please try again.");

    } finally {
      setIsSubmitting(false);
    }
  }

  // Display loading indicator
  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" />
        <p className="mt-3">Loading product...</p>
      </Container>
    );
  }

  return (
    <Container className="mt-4">

      <h1 className="mb-4">Edit Product</h1>

      {/* Display errors */}
      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}

      {/* Display success message */}
      {success && (
        <Alert variant="success">
          {success}
          <div className="mt-3">
            <Button
              variant="success"
              onClick={() => navigate("/products")}
            >
              Back to Products
            </Button>
          </div>
        </Alert>
      )}

      {/* Display form only when product loads successfully */}
      {!error && (
        <ProductForm
          product={product}
          setProduct={setProduct}
          handleSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      )}

    </Container>
  );
}

export default EditProduct;

// EditProduct.jsx allows users to update existing products by retrieving 
// the product ID from the URL, fetching the current product data with 
// Axios, displaying the information in a reusable ProductForm component, 
// and sending a PUT request to update the product. After a successful 
// update, the user is redirected back to the Products page.