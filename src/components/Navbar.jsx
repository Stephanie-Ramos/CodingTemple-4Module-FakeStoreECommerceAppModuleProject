import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function NavigationBar() {
  return (
    // Navbar Section 
   <Navbar bg="dark" variant="dark" expand="lg">
      {/* Container keeps everything centered on the page */}
      <Container>
        {/* Website Logo/Title */}
        <Navbar.Brand as={Link} to="/">
          FakeStore App
        </Navbar.Brand>

        <Nav className="me-auto">
            {/* React changes pages without refreshing */}
          <Nav.Link as={Link} to="/">
            Home
          </Nav.Link>

          <Nav.Link as={Link} to="/products">
            Products
          </Nav.Link>

          <Nav.Link as={Link} to="/add">
            Add Product
          </Nav.Link>

        </Nav>

      </Container>
    </Navbar>
  );
}

export default NavigationBar;