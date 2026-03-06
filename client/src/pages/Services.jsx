import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Services = () => {
    const services = [
        {
            title: 'Complaint Registration',
            description: 'A user-friendly interface to lodge complaints with detailed descriptions and attachment support.',
            icon: '📝'
        },
        {
            title: 'Real-time Status Tracking',
            description: 'Track the progress of your complaint from submission to resolution with live updates.',
            icon: '📊'
        },
        {
            title: 'Priority Management',
            description: 'Intelligent routing ensuring urgent issues are addressed immediately by the right department.',
            icon: '⚡'
        },
        {
            title: 'Secure Communication',
            description: 'Encrypted messaging channels between users and support agents for confidential discussions.',
            icon: '🔒'
        },
        {
            title: 'Analytics & Reporting',
            description: 'Comprehensive dashboards for admins to analyze trends and improve service quality.',
            icon: '📈'
        },
        {
            title: 'Multi-channel Support',
            description: 'Integration with email and SMS notifications to keep you informed on the go.',
            icon: '📱'
        }
    ];

    return (
        <div className="d-flex flex-column min-vh-100">
            <Navigation />
            <div className="py-5 bg-alt flex-grow-1">
                <Container>
                    <div className="text-center mb-5">
                        <div className="badge bg-primary-light text-primary px-3 py-2 rounded-pill mb-3 fw-700">SOLUTIONS</div>
                        <h1 className="display-4 fw-800 tracking-tight">Enterprise <span className="text-gradient">Services</span></h1>
                        <p className="text-secondary fs-5 mt-3">Comprehensive solutions for effective complaint management</p>
                    </div>

                    <Row className="gy-4">
                        {services.map((service, index) => (
                            <Col lg={4} md={6} key={index}>
                                <Card className="h-100 border-0 shadow-sm card-custom p-4">
                                    <Card.Body className="p-0">
                                        <div className="display-5 mb-4 p-3 bg-alt d-inline-block rounded-4">{service.icon}</div>
                                        <h4 className="fw-800 text-dark mb-3">{service.title}</h4>
                                        <Card.Text className="text-secondary fs-6 leading-relaxed">
                                            {service.description}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    <div className="text-center mt-5 pt-lg-5">
                        <Card className="border-0 shadow-lg p-5 rounded-4 bg-primary text-white">
                            <h2 className="fw-800 mb-3">Ready to experience ComplaintPro?</h2>
                            <p className="opacity-75 fs-5 mb-4">Join thousands of users who have streamlined their complaint resolution process.</p>
                            <Button as={Link} to="/register" size="lg" className="btn-light text-primary fw-800 px-5 py-3 border-0">Create Your Account</Button>
                        </Card>
                    </div>
                </Container>
            </div>
            <Footer />
        </div>
    );
};

export default Services;
