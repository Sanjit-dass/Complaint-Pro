import React, { useState, useEffect } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const Navigation = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const [isDark, setIsDark] = useState(localStorage.getItem('theme') === 'dark');

    useEffect(() => {
        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    const toggleTheme = () => setIsDark(!isDark);

    return (
        <Navbar expand="lg" className="glass-effect sticky-top py-3 shadow-none">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-800 d-flex align-items-center">
                    <img src="/logo.svg" alt="ComplaintPro" width="40" height="40" className="me-2" />
                    <span className="text-gradient me-1">Complaint</span>
                    <span className="text-dark">Pro</span>
                </Navbar.Brand>
                <div className="d-flex align-items-center gap-2 d-lg-none">
                    <button className="theme-toggle-btn" onClick={toggleTheme}>
                        {isDark ? '☀️' : '🌙'}
                    </button>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none">
                        <span className="navbar-toggler-icon"></span>
                    </Navbar.Toggle>
                </div>
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center gap-2">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/about">About</Nav.Link>
                        <Nav.Link as={Link} to="/services">Services</Nav.Link>
                        <Nav.Link as={Link} to="/contact">Contact</Nav.Link>

                        <div className="d-none d-lg-flex align-items-center ms-2">
                            <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Theme">
                                {isDark ? '☀️' : '🌙'}
                            </button>
                        </div>

                        {user ? (
                            <div className="ms-lg-3 d-flex gap-2 align-items-center">
                                <Nav.Link as={Link} to="/dashboard" className="text-primary">Dashboard</Nav.Link>
                                {user.role === 'admin' && (
                                    <Nav.Link as={Link} to="/admin" className="text-accent">Admin</Nav.Link>
                                )}
                                <Button variant="link" className="text-danger text-decoration-none fw-bold small ms-2 px-0 shadow-none" onClick={handleLogout}>Logout</Button>
                            </div>
                        ) : (
                            <div className="ms-lg-4 d-flex gap-3">
                                <Button as={Link} to="/login" variant="link" className="text-secondary text-decoration-none px-3 shadow-none">Login</Button>
                                <Button as={Link} to="/register" className="btn-primary-custom">Get Started</Button>
                            </div>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
