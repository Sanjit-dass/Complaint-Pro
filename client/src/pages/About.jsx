import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="d-flex flex-column min-vh-100 bg-alt">
            <Navigation />
            <div className="py-5 flex-grow-1">
                <Container>
                    <Row className="justify-content-center mb-5 text-center">
                        <Col lg={8}>
                            <div className="badge bg-primary-light text-primary px-3 py-2 rounded-pill mb-3 fw-700">OUR STORY</div>
                            <h1 className="display-4 fw-800 mb-4 tracking-tight">About <span className="text-gradient">ComplaintPro</span></h1>
                            <p className="lead text-secondary fs-4">
                                We are dedicated to bridging the gap between service providers and consumers through transparent and efficient complaint management.
                            </p>
                        </Col>
                    </Row>

                    <Row className="align-items-center mb-5 gy-4">
                        <Col lg={6}>
                            <div className="pe-lg-5">
                                <h2 className="fw-800 mb-4 h1">Our Mission</h2>
                                <p className="text-secondary fs-5 leading-relaxed">
                                    To empower users by providing a seamless platform for voicing concerns and ensuring that every complaint is heard, tracked, and resolved in a timely manner. We believe in accountability and user satisfaction above all else.
                                </p>
                            </div>
                        </Col>
                        <Col lg={6}>
                            <Card className="border-0 shadow-lg p-5 rounded-4 bg-white">
                                <Card.Body className="p-0">
                                    <div className="text-primary fs-1 mb-4">“</div>
                                    <h3 className="fw-700 mb-4 italic">
                                        Customer service shouldn't be a department, it should be the entire company.
                                    </h3>
                                    <div className="d-flex align-items-center">
                                        <div className="bg-primary-light p-2 rounded-circle me-3">⭐</div>
                                        <div>
                                            <h6 className="fw-800 mb-0 text-primary">Sanjit Das</h6>
                                            <small className="text-muted">Visionary Leader</small>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <Row className="mt-5 pt-lg-5">
                        <Col md={12} className="text-center mb-5">
                            <h2 className="fw-800 display-6">Our Core Values</h2>
                        </Col>
                        {[
                            { title: 'Transparency', text: 'Open and clear communication at every step.', icon: '👁️' },
                            { title: 'Efficiency', text: 'Quick resolution times and streamlined processes.', icon: '⚡' },
                            { title: 'Security', text: 'Protecting user data with enterprise-grade security.', icon: '🛡️' }
                        ].map((val, idx) => (
                            <Col md={4} key={idx} className="mb-4">
                                <Card className="h-100 border-0 shadow-sm text-center p-4 card-custom">
                                    <Card.Body>
                                        <div className="fs-1 mb-3">{val.icon}</div>
                                        <h5 className="fw-800 text-dark mb-3 fs-4">{val.title}</h5>
                                        <p className="text-secondary mb-0">{val.text}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>
            <Footer />
        </div>
    );
};

export default About;
