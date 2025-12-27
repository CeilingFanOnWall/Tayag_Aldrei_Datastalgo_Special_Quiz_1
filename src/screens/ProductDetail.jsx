import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Row, Col, Image, Button, Card, Form, Alert, Badge } from 'react-bootstrap'
import Rating from '../components/Rating'
import products from '../products'


function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const product = products.find(p => p._id === id)
  const [qty, setQty] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleBack = () => {
    try {
      if (window && window.history && window.history.length > 1) {
        navigate(-1)
      } else {
        navigate('/products')
      } 
    } catch (err) {
      navigate('/products')
    }
  }

  if (!product) {
    return (
      <div>
        <Button variant="outline-primary" onClick={handleBack} className="mb-3">
          <i className="fas fa-arrow-left me-2"></i>
          Back
        </Button>
        <h2>Product not found</h2>
      </div>
    )
  }

  return (
    <div>
      <Button
        variant="link"
        onClick={handleBack}
        className="mb-3 p-0"
        style={{ textDecoration: 'none', color: 'white' }}
        aria-label="Go back"
      >
        <i className="fas fa-arrow-left me-2"></i>
        Back
      </Button>

      <Row className="align-items-center">
        <Col md={6} className="text-center">
          <Image src={product.image} alt={product.name} fluid rounded />
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <div className="mb-3">
                <Badge bg="primary" className="me-2">
                  <i className="fas fa-building me-1"></i>
                  {product.brand}
                </Badge>
                <Badge bg="secondary">
                  <i className="fas fa-tag me-1"></i>
                  {product.category}
                </Badge>
              </div>

              <Card.Title>{product.name}</Card.Title>

              <div className="my-3">
                <Rating value={product.rating} text={`${product.numReviews} reviews`} color="#f8e825" />
              </div>

              <Card.Text>{product.description}</Card.Text>
              <h3>₱{product.price.toLocaleString('en-PH')}</h3>

              <div className="my-3">
                <strong>Stock: </strong>
                {product.countInStock > 0 ? (
                  <span>{product.countInStock} available</span>
                ) : (
                  <span className="text-danger">Out of stock</span>
                )}
              </div>

              {product.countInStock > 0 && (
                <Form.Group className="mb-3" controlId="qty">
                  <Form.Label>Quantity</Form.Label>
                  <Form.Select value={qty} onChange={e => setQty(Number(e.target.value))} style={{ maxWidth: 120 }}>
                    {Array.from({ length: product.countInStock }, (_, i) => i + 1).map(x => (
                      <option key={x} value={x}>{x}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              )}

              <div style={{ position: 'relative' }}>
                <Button
                  variant="primary"
                  disabled={product.countInStock === 0}
                  onClick={() => {
                    if (product.countInStock > 0) {
                      setShowSuccess(true)
                      setTimeout(() => setShowSuccess(false), 1800)
                    }
                  }}
                >
                  {product.countInStock === 0 ? 'Out of stock' : 'Add To Cart'}
                </Button>

                {showSuccess && (
                  <Alert
                    variant="success"
                    style={{ position: 'absolute', right: 0, top: '-2.5rem', zIndex: 20 }}
                  >
                    Added to cart successfully
                  </Alert>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default ProductDetail