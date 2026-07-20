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

return (
  <div>
    <h1>Products</h1>
    <div className="d-flex flex-wrap gap-4">

      {products.map((product) => (
        <ProductCard 
          key={product.id}
          product={product}
        />
      ))}
    </div>
  </div>
);
}

export default Products;