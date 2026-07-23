// creates the application's landing page using React Bootstrap 
// components for a clean, responsive layout. It welcomes users, 
// explains the project's purpose and technologies, and provides 
// a "Browse Products" button that uses React Router to navigate 
// to the Products page without refreshing the browser.

// centers the content on the page, adds spacing, and makes the layout responsive on different screen sizes.
import Container from "react-bootstrap/Container";
// This gives you pre-styled buttons without writing your own CSS.
import Button from "react-bootstrap/Button";
// Imports the Bootstrap Card component. A card groups related content together inside a bordered box with optional styling.
import Card from "react-bootstrap/Card";
// lets users navigate to another page without refreshing the browser, creating a smoother experience.
import { Link } from "react-router-dom";


function Home() {
  return (
    // bootstrap container: centerd content, responsive images, and spacing from navbar
    <Container className="mt-5">
      {/* card component: creates a professional landing page section */}
      <Card className="text-center shadow-sm">
        {/* Holds all the content inside the card, including the title, text, list, and button. */}
        <Card.Body>
          <Card.Title className="display-4">
            Welcome to FakeStore
          </Card.Title>
          {/* Creates a paragraph inside the card. */}
          <Card.Text className="mt-3">
            A React-based e-commerce application that allows users
            to browse, create, update, and delete products using
            the FakeStore API.
          </Card.Text>

          <Card.Text>
            This project demonstrates:
            <ul className="text-start mt-3">
              <li>
                React component-based architecture
              </li>
              <li>
                React Router navigation
              </li>
              <li>
                Axios API requests
              </li>
              <li>
                CRUD operations (Create, Read, Update, Delete)
              </li>
              <li>
                React Bootstrap responsive design
              </li>
            </ul>
          </Card.Text>

          {/* Dynamic Navigation Button: behaves like a react router link */}
          <Button
            as={Link}
            to="/products"
            variant="success"
            size="lg"
          >
            Browse Products
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}
export default Home;