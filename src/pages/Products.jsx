import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Products() {
  // useState stores the information in a box, SetProducts updates the box 
  const [products, setProducts] = useState([]);
  
  // when the Products page opens, fetch the products 
  useEffect (() => {

    // this sends: GET https://fakestoreapi.com/products
    api.get("/products")
      // The API sends back JSON data.
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
    
  }, []); 

function handleDelete(id) {

  if (!window.confirm("Are you sure you want to delete this product?")) {
    return;
  }

  api.delete(`/products/${id}`)
    .then(() => {
      // creates a new array and updates the screen immediately
      setProducts(products.filter((product) => product.id !== id));

    })
    .catch((error) => {

      console.log(error);

    });

}

return (
  <div>
    <h1>Products</h1>
    <div className="d-flex flex-wrap gap-4">

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={handleDelete}
        />
      ))}
    </div>
  </div>
);
}

export default Products;