import React from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Contact = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navigation />
      <div className="py-5 bg-alt flex-grow-1">
        <Container>
          <Row className="justify-content-center mb-5 text-center">
            <Col lg={8}>
              <div className="badge bg-primary-light text-primary px-3 py-2 rounded-pill mb-3 fw-700">GET IN TOUCH</div>
              <h1 className="display-4 fw-800 tracking-tight">How can we <span className="text-gradient">help you?</span></h1>
              <p className="lead text-secondary fs-5">
                Our support team is available 24/7 to assist you with any inquiries or technical issues.
              </p>
            </Col>
          </Row>

          <Row className="justify-content-center gy-4">
            <Col lg={4}>
              <Card className="h-100 border-0 shadow-sm p-4 rounded-4 card-custom">
                <h4 className="fw-800 mb-4 h4">Contact Information</h4>
                <div className="d-flex align-items-start mb-4">
                  <div className="bg-primary-light p-3 rounded-4 me-3 fs-3">📍</div>
                  <div>
                    <h6 className="fw-800 mb-1">Global Headquarters</h6>
                    <p className="text-secondary small mb-0">123 Resolve Street, Tech District<br />California, CA 90210, USA</p>
                  </div>
                </div>
                <div className="d-flex align-items-start mb-4">
                  <div className="bg-primary-light p-3 rounded-4 me-3 fs-3">📧</div>
                  <div>
                    <h6 className="fw-800 mb-1">Email Support</h6>
                    <p className="text-secondary small mb-0">support@complaintpro.com<br />sanjit9842@gmail.com</p>
                  </div>
                </div>
                <div className="d-flex align-items-start">
                  <div className="bg-primary-light p-3 rounded-4 me-3 fs-3">📞</div>
                  <div>
                    <h6 className="fw-800 mb-1">24/7 Hotline</h6>
                    <p className="text-secondary small mb-0">+977 9807058858<br />+1 (800) RESOLVE</p>
                  </div>
                </div>
              </Card>
            </Col>

            <Col lg={7}>
              <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
                <Card.Body className="p-5">
                  <h4 className="fw-800 mb-4 h4">Send us a direct message</h4>
                  <Form>
                    <Row>
                      <Col md={6} className="mb-4">
                        <Form.Group controlId="formName">
                          <Form.Label className="fw-700 small text-uppercase">Full Name</Form.Label>
                          <Form.Control type="text" placeholder="John Doe" className="py-3 px-4 bg-alt border-0" />
                        </Form.Group>
                      </Col>
                      <Col md={6} className="mb-4">
                        <Form.Group controlId="formEmail">
                          <Form.Label className="fw-700 small text-uppercase">Email Address</Form.Label>
                          <Form.Control type="email" placeholder="john@example.com" className="py-3 px-4 bg-alt border-0" />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4" controlId="formSubject">
                      <Form.Label className="fw-700 small text-uppercase">Subject</Form.Label>
                      <Form.Control type="text" placeholder="How can we help?" className="py-3 px-4 bg-alt border-0" />
                    </Form.Group>

                    <Form.Group className="mb-4" controlId="formMessage">
                      <Form.Label className="fw-700 small text-uppercase">Message Detail</Form.Label>
                      <Form.Control as="textarea" rows={4} placeholder="Tell us more about your issue..." className="py-3 px-4 bg-alt border-0" />
                    </Form.Group>

                    <Button className="btn-primary-custom w-100 py-3 shadow-none border-0" type="submit">
                      Send Secure Message
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
