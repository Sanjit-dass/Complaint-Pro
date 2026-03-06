import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Register = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        setLoading(true);
        try {
            await axios.post('/api/auth/register', {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password
            });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data || "Registration failed. Try again.");
        }
        setLoading(false);
    };

    return (
        <div className="d-flex flex-column min-vh-100 bg-alt">
            <Navigation />
            <div className="flex-grow-1 d-flex align-items-center py-5">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={7} md={10}>
                            <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
                                <Card.Body className="p-0">
                                    <Row className="g-0">
                                        <Col md={12} className="p-5">
                                            <div className="text-center mb-5">
                                                <h2 className="fw-800 text-dark mb-2">Create Premium Account</h2>
                                                <p className="text-secondary">Join ComplaintPro to streamline your resolutions</p>
                                            </div>
                                            {error && <div className="alert alert-danger border-0 small py-3 rounded-3 mb-4">{error}</div>}
                                            <Form onSubmit={handleSubmit}>
                                                <Row>
                                                    <Col md={6} className="mb-4">
                                                        <Form.Group controlId="firstName">
                                                            <Form.Label className="fw-700 small text-uppercase mb-2">First Name</Form.Label>
                                                            <Form.Control
                                                                type="text"
                                                                placeholder="John"
                                                                className="py-3 px-4 bg-alt border-0"
                                                                required
                                                                onChange={handleChange}
                                                            />
                                                        </Form.Group>
                                                    </Col>
                                                    <Col md={6} className="mb-4">
                                                        <Form.Group controlId="lastName">
                                                            <Form.Label className="fw-700 small text-uppercase mb-2">Last Name</Form.Label>
                                                            <Form.Control
                                                                type="text"
                                                                placeholder="Doe"
                                                                className="py-3 px-4 bg-alt border-0"
                                                                required
                                                                onChange={handleChange}
                                                            />
                                                        </Form.Group>
                                                    </Col>
                                                </Row>

                                                <Form.Group className="mb-4" controlId="email">
                                                    <Form.Label className="fw-700 small text-uppercase mb-2">Work Email</Form.Label>
                                                    <Form.Control
                                                        type="email"
                                                        placeholder="john@company.com"
                                                        className="py-3 px-4 bg-alt border-0"
                                                        required
                                                        onChange={handleChange}
                                                    />
                                                </Form.Group>

                                                <Row>
                                                    <Col md={6} className="mb-4">
                                                        <Form.Group controlId="password">
                                                            <Form.Label className="fw-700 small text-uppercase mb-2">Password</Form.Label>
                                                            <Form.Control
                                                                type="password"
                                                                placeholder="••••••••"
                                                                className="py-3 px-4 bg-alt border-0"
                                                                required
                                                                onChange={handleChange}
                                                            />
                                                        </Form.Group>
                                                    </Col>
                                                    <Col md={6} className="mb-5">
                                                        <Form.Group controlId="confirmPassword">
                                                            <Form.Label className="fw-700 small text-uppercase mb-2">Confirm Password</Form.Label>
                                                            <Form.Control
                                                                type="password"
                                                                placeholder="••••••••"
                                                                className="py-3 px-4 bg-alt border-0"
                                                                required
                                                                onChange={handleChange}
                                                            />
                                                        </Form.Group>
                                                    </Col>
                                                </Row>

                                                <Button type="submit" className="btn-primary-custom w-100 py-3 border-0 shadow-lg" disabled={loading}>
                                                    {loading ? 'Creating Account...' : 'Get Started for Free'}
                                                </Button>
                                            </Form>
                                            <div className="text-center mt-5">
                                                <p className="text-secondary small">
                                                    Already have an account? <Link to="/login" className="fw-bold text-primary text-decoration-none">Sign in here</Link>
                                                </p>
                                            </div>
                                        </Col>
                                    </Row>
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

export default Register;
