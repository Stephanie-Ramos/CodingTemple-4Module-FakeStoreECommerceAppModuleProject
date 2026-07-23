import { useEffect, useState } from "react";
// Allows the component to read values from the URL.
import { useParams } from "react-router-dom";
import api from "../services/api";
// Imports Bootstrap Components
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Spinner from "react-bootstrap/Spinner";

function ProductDetails() {

  // Reads the product id dynamically
  const { id } = useParams();

  // After the API call, it would output data
  const [product, setProduct] = useState(null);

  // Runs code after the component renders. Used here to fetch product information from the API.
  useEffect(() => {
    // fetch one product
    api.get(`/products/${id}`)
      // Runs when the API successfully returns data.
      .then((response) => {
        // Updates the product state with the API data.
        setProduct(response.data);
      })
      // Runs if the API request fails.
      .catch((error) => {
        // Prints the error in the browser console for debugging.
        console.log(error);
      });

  // The dependency array controls when useEffect runs. When the page first loads and if the product ID changes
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
    // Creates a responsive page container.
    <Container className="mt-4">
      {/* Product Card: Creates a Bootstrap card to organize product information. */}
      <Card>
        {/* Product Image: Creates the image section of the card. */}
        <Card.Img
          // Places the image at the top of the card.
          variant="top"
          // Uses the image URL from the API.
          src={product.image}
          // Image Styling: Controls image appearance.
          style={{
            height: "400px",
            // Keeps the entire image visible without stretching or cropping.
            objectFit: "contain"
          }}
        />
        {/* Card Body: Contains the product information. */}
        <Card.Body>
          {/* Product Title: Displays the product name. */}
          <Card.Title>
            {product.title}
          </Card.Title>

          {/* Product Description: Displays the product description from the API. */}
          <Card.Text>
            {product.description}
          </Card.Text>

          {/* Product Category: Makes "Category:" bold. */}
          <Card.Text>
            <strong>
              Category:
            </strong>{" "}
            {product.category}
          </Card.Text>

          {/* Product Price: Makes "Price:" bold and displays the price */}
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

// ProductDetails.jsx displays information about a single product by 
// reading the product ID from the URL using React Router, fetching 
// that product from the FakeStore API with Axios, and storing the 
// response using React state. It includes loading handling, 
// responsive Bootstrap styling, and dynamically displays the product 
// image, title, description, category, and price once the data is 
// available.