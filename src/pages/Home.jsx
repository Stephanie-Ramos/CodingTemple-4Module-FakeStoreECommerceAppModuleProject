import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";


function Home() {
  return (
    // bootstrap container: centerd content, responsive images, and spacing from navbar
    <Container className="mt-5">
      {/* card component: creates a professional landing page section */}
      <Card className="text-center shadow-sm">
        <Card.Body>
          <Card.Title className="display-4">
            Welcome to FakeStore
          </Card.Title>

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