import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import NotFound from "./pages/NotFound";

// App.jsx serves as the main component of the React application and 
// defines the application's routing using React Router. It wraps the 
// app in BrowserRouter, displays the navigation bar on every page, 
// and uses Routes and Route to render the appropriate page component 
// based on the current URL, including dynamic routes for viewing and 
// editing individual products and a fallback NotFound page for 
// invalid URLs.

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