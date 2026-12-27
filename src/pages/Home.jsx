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
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
// lets users navigate to another page without refreshing the browser, creating a smoother experience.
import { Link } from "react-router-dom";


function Home() {
  return (
    <Container className="py-5">

      {/* Hero Section */}
      {/* bg-light	Adds a light background.
          rounded-4	Creates rounded corners.
          p-4	Adds padding on smaller screens.
          p-md-5	Increases padding on medium screens and larger.
          text-center	Centers the content.
          shadow-sm	Adds a subtle shadow.
          mb-5	Adds bottom spacing. */}
      <section className="bg-light rounded-4 p-4 p-md-5 text-center shadow-sm mb-5">

        {/* Typography */}
        <h1 className="display-4 fw-bold">
          Welcome to FakeStore
        </h1>

        <p className="lead text-secondary mt-3 mb-4">
          A React-based e-commerce application where you
          can browse, create, update, and manage products.
        </p>

        <Button
          as={Link}
          to="/products"
          variant="success"
          size="lg"
          className="px-4"
        >
          Browse Products
        </Button>

      </section>

      {/* Features Section */}
      <section>

        <h2 className="text-center fw-bold mb-4">
          Project Features
        </h2>

        <Row className="g-4">

          {/* Feature 1 */}
          {/* Responsive feature cards */}
          <Col xs={12} md={4}>
            {/* Consistent card heights */}
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center p-4">

                <h3 className="h5 fw-bold">
                  Product Management
                </h3>

                <Card.Text className="text-secondary mt-3">
                  Browse products, view product details,
                  add new products, edit existing products,
                  and delete products.
                </Card.Text>

              </Card.Body>
            </Card>
          </Col>

          {/* Feature 2 */}
          <Col xs={12} md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center p-4">

                <h3 className="h5 fw-bold">
                  API Integration
                </h3>

                <Card.Text className="text-secondary mt-3">
                  Communicate with the FakeStore API
                  using Axios to perform CRUD operations
                  and retrieve product information.
                </Card.Text>

              </Card.Body>
            </Card>
          </Col>

          {/* Feature 3 */}
          <Col xs={12} md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center p-4">

                <h3 className="h5 fw-bold">
                  Responsive Design
                </h3>

                <Card.Text className="text-secondary mt-3">
                  Built with React Bootstrap to create
                  a responsive interface for mobile,
                  tablet, and desktop devices.
                </Card.Text>

              </Card.Body>
            </Card>
          </Col>

        </Row>

      </section>

    </Container>
  );
}

export default Home;