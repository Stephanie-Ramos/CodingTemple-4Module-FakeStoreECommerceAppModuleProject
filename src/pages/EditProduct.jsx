import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Container from "react-bootstrap/Container";

import api from "../services/api";
import ProductForm from "../components/ProductForm";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: ""
  });

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  function handleSubmit(event) {
    event.preventDefault();

    api
      .put(`/products/${id}`, product)
      .then((response) => {
        console.log(response.data);

        navigate("/products");
      })
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    <Container className="mt-4">
      <h1>Edit Product</h1>

      <ProductForm
        product={product}
        setProduct={setProduct}
        handleSubmit={handleSubmit}
      />
    </Container>
  );
}

export default EditProduct;