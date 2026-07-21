import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Container from "react-bootstrap/Container";
import ProductForm from "../components/ProductForm";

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
      <ProductForm
        product={product}
        setProduct={setProduct}
        handleSubmit={handleSubmit}
      />
    </Container>
  );
}

export default AddProduct;