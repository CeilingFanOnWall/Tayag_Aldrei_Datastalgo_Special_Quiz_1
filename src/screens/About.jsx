import React from 'react'
import { Container, Row, Col, Image, Card } from 'react-bootstrap'

function About() {
  return (
    <>
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={10}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4 p-md-5">
                <Row className="align-items-center">
                  <Col md={4} className="text-center mb-4 mb-md-0">
                    <Image 
                      src="/images/PC Logic Logo.png"
                      alt="PC Logic logo"
                      fluid 
                      style={{ maxWidth: 250 }} 
                    />
                  </Col>
                  <Col md={8}>
                    <h2 className="mb-4">About PC Logic</h2>
                    <p>
                      PC Logic is a trade name of <strong>RET888 Technology Corp.</strong>
                      It is a System and Security Solutions based company.
                    </p>
                    <p>
                      We specialize in providing Computer Products and their components and parts,
                      Security Solutions from CCTV to Access control systems, along with
                      Maintenance and support services. Catering clients all over the country.
                    </p>
                    
                    <hr className="my-4" />
                    
                    <h5 className="mb-3">Contact Us</h5>
                    <p className="mb-2">
                      <i className="fas fa-envelope text-primary me-2"></i>
                      <a href="mailto:pclogicbalibago@gmail.com" className="text-decoration-none">
                        pclogicbalibago@gmail.com
                      </a>
                    </p>
                    <p className="mb-4">
                      <i className="fas fa-phone text-primary me-2"></i>
                      <a href="tel:09177498881" className="text-decoration-none">
                        0917 749 8881
                      </a>
                    </p>

                    <button 
                      type="button" 
                      className="btn btn-primary btn-lg"
                      onClick={() => window.open('https://www.facebook.com/pclogic.ph/', '_blank', 'noopener,noreferrer')}
                    >
                      <i className="fab fa-facebook me-2"></i>
                      Visit our Facebook Page
                    </button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default About
