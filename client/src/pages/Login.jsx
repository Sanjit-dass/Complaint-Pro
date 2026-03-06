import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await axios.post('/api/auth/login', { email, password });
            localStorage.setItem('user', JSON.stringify(res.data));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data || "Invalid credentials");
        }
        setLoading(false);
    };

    return (
        <div className="d-flex flex-column min-vh-100 bg-alt">
            <Navigation />
            <div className="flex-grow-1 d-flex align-items-center py-5">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={5} md={8}>
                            <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
                                <Card.Body className="p-5">
                                    <div className="text-center mb-5">
                                        <h2 className="fw-800 text-dark mb-2">Welcome Back</h2>
                                        <p className="text-secondary">Login to your premium account</p>
                                    </div>
                                    {error && <div className="alert alert-danger border-0 small py-3 rounded-3">{error}</div>}
                                    <Form onSubmit={handleSubmit}>
                                        <Form.Group className="mb-4" controlId="email">
                                            <Form.Label className="fw-700 small text-uppercase mb-2">Email Address</Form.Label>
                                            <Form.Control
                                                type="email"
                                                placeholder="name@company.com"
                                                className="py-3 px-4 bg-alt border-0"
                                                required
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-4" controlId="password">
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                <Form.Label className="fw-700 small text-uppercase mb-0">Password</Form.Label>
                                                <Link to="#" className="text-primary small text-decoration-none fw-600">Forgot?</Link>
                                            </div>
                                            <Form.Control
                                                type="password"
                                                placeholder="••••••••"
                                                className="py-3 px-4 bg-alt border-0"
                                                required
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-5">
                                            <Form.Check type="checkbox" label={<span className="small text-secondary">Keep me logged in for 30 days</span>} />
                                        </Form.Group>

                                        <Button type="submit" className="btn-primary-custom w-100 py-3 border-0" disabled={loading}>
                                            {loading ? 'Authenticating...' : 'Sign In'}
                                        </Button>
                                    </Form>
                                    <div className="text-center mt-4">
                                        <p className="text-secondary small">
                                            New to ComplaintPro? <Link to="/register" className="fw-bold text-primary text-decoration-none">Create a premium account</Link>
                                        </p>
                                    </div>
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

export default Login;
