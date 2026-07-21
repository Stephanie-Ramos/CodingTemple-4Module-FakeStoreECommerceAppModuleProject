import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function ProductForm({ product, setProduct, handleSubmit }) {


  function handleChange(event) {

    setProduct({
      ...product,
      [event.target.name]: event.target.value
    });

  }

  return (

    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control
          name="title"
          value={product.title}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Price</Form.Label>
        <Form.Control
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          name="description"
          value={product.description}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Category</Form.Label>
        <Form.Control
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Image URL</Form.Label>
        <Form.Control
          name="image"
          value={product.image}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Button type="submit">
        Submit Product
      </Button>
    </Form>
  );
}

export default ProductForm;