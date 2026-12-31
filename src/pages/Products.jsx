// useState → allows the component to store and update information (state).
// useEffect → allows the component to perform actions after rendering, such as fetching data from an API.
import { useEffect, useState } from "react";
// Imports the Axios instance created in api.js.
// This allows the component to communicate with the FakeStore API.
import api from "../services/api";
import ProductCard from "../components/ProductCard";

import Container from "react-bootstrap/Container";
// Creates a Bootstrap row.
// Used with Col to create responsive layouts.
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
// Imports Bootstrap alert messages.
// Used to display errors to the user.
import Alert from "react-bootstrap/Alert";
// Imports a loading animation.
// Displays while products are being retrieved from the API.
import Spinner from "react-bootstrap/Spinner";

function Products() {

  // useState stores the information in a box, setProducts updates the box
  const [products, setProducts] = useState([]);
  // Tracks whether the application is currently loading products. 
  const [loading, setLoading] = useState(true);
  // Stores error messages.
  const [error, setError] = useState("");


  
useEffect(() => {
  // Retrieve products from FakeStoreAPI
  api.get("/products")
    .then((response) => {

      // Retrieve newly added products
      const savedProducts =
        JSON.parse(localStorage.getItem("localProducts")) || [];

      // Retrieve previously edited API products
      const updatedProducts =
        JSON.parse(localStorage.getItem("updatedProducts")) || [];
      
      const deletedProductIds =
        JSON.parse(localStorage.getItem("deletedProductIds")) || [];

      // Exclude API products that were previously deleted.
      const activeApiProducts = response.data.filter(
        (product) =>
          !deletedProductIds.some(
            (deletedId) => String(deletedId) === String(product.id)
          )
      );

      // Apply saved edits to original API products
      const mergedApiProducts = response.data.map((product) => {
        const updatedProduct = updatedProducts.find(
          (item) => String(item.id) === String(product.id)
        );

        return updatedProduct
          ? { ...product, ...updatedProduct }
          : product;
      });

      // Combine API products with locally added products
      const allProducts = [
        ...mergedApiProducts,
        ...savedProducts
      ];

      // Update the displayed product list
      setProducts(allProducts);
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
    // Ask the user to confirm deletion
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    // Check whether the product exists in localStorage
    const savedProducts =
      JSON.parse(localStorage.getItem("localProducts")) || [];

    const isLocalProduct = savedProducts.some(
      (product) => product.id === id
    );

    // If the product was saved locally
    if (isLocalProduct) {

      // Remove the product from localStorage
      const updatedProducts = savedProducts.filter(
        (product) => product.id !== id
      );

      localStorage.setItem(
        "localProducts",
        JSON.stringify(updatedProducts)
      );

      // Remove the product from the displayed list
      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== id)
      );

      return;
    }

    // If the product came from FakeStoreAPI, send a DELETE request
    api.delete(`/products/${id}`)
      .then(() => {

        // Remove the product from the displayed list
        setProducts((currentProducts) =>
          currentProducts.filter((product) => product.id !== id)
        );

      })
      .catch((error) => {
        console.log(error);
        setError("Unable to delete product. Please try again.");
      });
  }
  
  // Checks if products are still loading 
  if (loading) {
    return (
      <div className="text-center mt-5">
        {/* Displays bootstrap loading animation */}
        <Spinner animation="border" />
        <p className="mt-3">Loading products...</p>
      </div>
    );

  }

  return (
    // creates responsive page spacing 
    <Container className="mt-4">
      {/* page title */}
      <h1 className="mb-4">Products</h1>
      {/* Display error message only if there's one */}
      {error && (
        // creates a red bootstrap alert box
        <Alert variant="danger">
          {error}
        </Alert>
      )}
      {/* Responsive Product Grid */}
      <Row>
        {/* Loop through products */}
        {products.map((product) => (
          // Responsive Columns
          <Col
            // key helps React identify each product efficiently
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
            {/* Product Card Component */}
            <ProductCard
            // passes the product information as a prop
              product={product}
              // passes the delete function to the ProductCard
              onDelete={handleDelete}
            />

          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Products;

// Products.jsx is responsible for managing the product listing page. 
// It retrieves products from the FakeStore API using Axios, stores the 
// data with useState, handles loading and errors, displays products 
// using reusable ProductCard components, and allows users to delete 
// products while maintaining a responsive Bootstrap layout.