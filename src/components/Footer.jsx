import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-primary">
      <Container>
        <Row className="py-2 align-items-center">
          <Col xs={12} md={4} className="text-center text-md-start mb-2 mb-md-0">
            <div className="text-white mb-1 fs-6 fw-bold">
              <i className="fas fa-desktop me-2"></i>
              PC Logic
            </div>
            <p className="text-white-50 small mb-0" style={{fontSize: '0.8rem'}}>
              Your trusted source for quality computer products
            </p>
          </Col>
          
          <Col xs={12} md={4} className="text-center mb-2 mb-md-0">
            <h6 className="text-white mb-1 fw-bold" style={{fontSize: '0.9rem'}}>Quick Links</h6>
            <div className="d-flex gap-2 justify-content-center small">
              <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
              <span className="text-white-50">|</span>
              <Link to="/products" className="text-white-50 text-decoration-none">Products</Link>
              <span className="text-white-50">|</span>
              <Link to="/about" className="text-white-50 text-decoration-none">About</Link>
            </div>
          </Col>
          
          <Col xs={12} md={4} className="text-center text-md-end">
            <div className="d-flex gap-2 justify-content-center justify-content-md-end align-items-center">
              <span className="text-white-50 small me-2">Follow us:</span>
              <a href="#facebook" className="text-white fs-6">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#twitter" className="text-white fs-6">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#instagram" className="text-white fs-6">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </Col>
        </Row>
        
        <Row className="border-top border-white border-opacity-25 py-2">
          <Col className="text-center">
            <p className="text-white-50 mb-0" style={{fontSize: '0.75rem'}}>
              &copy; 2025 PC Logic. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
