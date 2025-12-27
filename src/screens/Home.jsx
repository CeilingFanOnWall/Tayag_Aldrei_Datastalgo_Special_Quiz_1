import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import products from '../products'
import Product from '../components/Product'

function Home() {
  const featuredProducts = products.slice(0, 4)

  return (
    <>
      <div
        className="site-banner"
        style={{
          width: '100%',
          height: '50vh',
          minHeight: 300,
          backgroundImage: "url('/images/Store Front.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        role="img"
        aria-label="Store banner"
      >
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(3px)',
          WebkitBackdropFilter: 'blur(3px)',
        }} />
        <div style={{ 
          position: 'relative', 
          zIndex: 1, 
          textAlign: 'center', 
          color: 'white',
          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        }}>
          <h1 className="display-4 fw-bold mb-3">Welcome to PC Logic</h1>
          <p className="lead mb-4">Your Trusted Computer & Security Solutions Partner</p>
          <Link to="/about">
            <Button variant="primary" size="lg">
              <i className="fas fa-info-circle me-2"></i>
              About Us
            </Button>
          </Link>
        </div>
      </div>

      <Container className="py-5">
        <div className="text-center mb-4">
          <h2 className="mb-3">Featured Products</h2>
          <p className="text-muted">Check out our currently available products</p>
        </div>
        
        <Row className="g-4">
          {featuredProducts.map(product => (
            <Col key={product._id} sm={12} md={6} lg={3}>
              <Product product={product} />
            </Col>
          ))}
        </Row>

        <div className="text-center mt-4">
          <Link to="/products">
            <Button variant="primary" size="lg">
              View All Products
              <i className="fas fa-arrow-right ms-2"></i>
            </Button>
          </Link>
        </div>
      </Container>
    </>
  )
}

export default Home