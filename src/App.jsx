import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import NotFound from "./pages/NotFound";

function App() {
  return (
    // Tells React that this application will have multiple pages. 
    <BrowserRouter>
      {/* Traffic Controller: Decides which page to display based on the URL */}
      
      <NavigationBar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        {/* Accepts any product ID */}
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/add" element={<AddProduct />} />

        <Route path="/edit/:id" element={<EditProduct />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
      
    </BrowserRouter>
  );
}

export default App;