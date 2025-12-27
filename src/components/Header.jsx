import React from 'react'
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom'

function Header() {
  return (
    <Navbar expand="lg" bg='primary' variant='dark' collapseOnSelect>
      <Container fluid>
        <Navbar.Brand as={Link} to="/">PC Logic</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarColor01" />
        <Navbar.Collapse id="navbarColor01">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/products">
              <i className='fas fa-box me-2' />
              Product Listing
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header