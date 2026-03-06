import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Home = () => {
    const features = [
        { title: 'Smart Registration', text: 'Quick and secure account creation with modern authentication.', icon: '🛡️' },
        { title: 'Seamless Submission', text: 'Effortless complaint lodging with support for multimedia attachments.', icon: '⚡' },
        { title: 'Live Tracking', text: 'Monitor your grievance status in real-time with granular updates.', icon: '🎯' },
        { title: 'Encrypted Security', text: 'Your data is protected with industry-standard encryption protocols.', icon: '🔐' },
    ];

    return (
        <div className="d-flex flex-column min-vh-100">
            <Navigation />

            {/* Hero Section */}
            <section className="hero-section flex-grow-1 d-flex align-items-center py-5">
                <Container>
                    <Row className="justify-content-center text-center">
                        <Col lg={9}>
                            <div className="badge bg-primary-light text-primary px-3 py-2 rounded-pill mb-4 fw-700">
                                🚀 The Future of Dispute Resolution
                            </div>
                            <h1 className="display-2 fw-800 mb-4 tracking-tight">
                                Streamline Your Complaints, <span className="text-gradient">Simplify Resolutions</span>
                            </h1>
                            <p className="lead text-secondary mb-5 px-lg-5 fs-4">
                                The most sophisticated platform to manage your grievances.
                                Experience a professional, transparent, and AI-driven complaint resolution system.
                            </p>
                            <div className="d-flex justify-content-center gap-3 flex-wrap">
                                <Button as={Link} to="/dashboard" size="lg" className="btn-primary-custom px-5 py-3">
                                    Get Started Now
                                </Button>
                                <Button as={Link} to="/contact" size="lg" variant="outline-dark" className="px-5 py-3 border-2 fw-700 rounded-3">
                                    Speak to Support
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Features Section */}
            <section className="section-padding bg-alt">
                <Container>
                    <div className="text-center mb-5">
                        <h2 className="display-5 fw-800 mb-3">Why Choose ComplaintPro?</h2>
                        <p className="text-secondary fs-5">Efficient, Transparent, and Secure Complaint Management</p>
                    </div>
                    <Row>
                        {features.map((feature, idx) => (
                            <Col lg={3} md={6} className="mb-4" key={idx}>
                                <Card className="h-100 card-custom text-center p-4 border-0">
                                    <Card.Body>
                                        <div className="display-4 mb-4">{feature.icon}</div>
                                        <Card.Title className="fw-800 mb-3 fs-4">{feature.title}</Card.Title>
                                        <Card.Text className="text-secondary">{feature.text}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* Tech Stack Section */}
            <section className="section-padding bg-white">
                <Container>
                    <div className="text-center mb-5">
                        <p className="text-primary fw-800 small text-uppercase tracking-widest mb-2">The Engine Under the Hood</p>
                        <h2 className="fw-800 mb-0">Architected with Modern Tech</h2>
                    </div>
                    <Row className="justify-content-center g-4">
                        {[
                            { name: 'React', desc: 'Frontend Framework', color: '#61DAFB', icon: '⚛️' },
                            { name: 'Node.js', desc: 'Runtime Environment', color: '#339933', icon: '🟢' },
                            { name: 'Express', desc: 'Backend Framework', color: '#000000', icon: '🚂' },
                            { name: 'MongoDB', desc: 'Database System', color: '#47A248', icon: '🍃' },
                            { name: 'Vite', desc: 'Build Tool', color: '#646CFF', icon: '⚡' },
                            { name: 'Bootstrap', desc: 'CSS Framework', color: '#7952B3', icon: '🟣' }
                        ].map((tech, idx) => (
                            <Col lg={4} md={6} key={idx} className="mb-4">
                                <Card className="h-100 card-custom text-center p-4 border-0">
                                    <Card.Body>
                                        <div className="display-4 mb-4">{tech.icon}</div>
                                        <Card.Title className="fw-800 mb-3 fs-4">{tech.name}</Card.Title>
                                        <Card.Text className="text-secondary">{tech.desc}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
