// Built in react tool that helps developers find potiential problems 
// in their code during development
import { StrictMode } from 'react'
// This tells react where the application should begi 
import { createRoot } from 'react-dom/client'
// This imports Bootstrap CSS so you can use Bootstrap classes throughout the app 
import 'bootstrap/dist/css/bootstrap.min.css';
// This imports your custom CSS
import './index.css'
// This imports your main React component. EX: Navbar, Home, Products, ProductCard...
import App from './App.jsx'

// Display the root of the application on the screen
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
