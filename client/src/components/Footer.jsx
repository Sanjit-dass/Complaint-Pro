import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-main border-top py-5 mt-auto">
            <Container>
                <Row className="gy-4">
                    <Col lg={4} md={6}>
                        <h4 className="fw-800 text-gradient mb-3">ComplaintPro</h4>
                        <p className="text-secondary mb-4 leading-relaxed">
                            The most sophisticated platform to manage your grievances.
                            Built with industry-leading technology to ensure transparency and rapid resolution.
                        </p>
                        <div className="d-flex gap-3">
                            <a href="#" className="text-muted fs-5 transition-all hover-primary">🔵</a>
                            <a href="#" className="text-muted fs-5 transition-all hover-primary">🐦</a>
                            <a href="#" className="text-muted fs-5 transition-all hover-primary">💼</a>
                        </div>
                    </Col>
                    <Col lg={2} md={6} className="offset-lg-1">
                        <h6 className="fw-800 text-white mb-3 uppercase tracking-wider" style={{ fontSize: '0.8rem' }}>Quick Links</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/" className="footer-nav-link small">Home</Link></li>
                            <li className="mb-2"><Link to="/about" className="footer-nav-link small">About Us</Link></li>
                            <li className="mb-2"><Link to="/services" className="footer-nav-link small">Services</Link></li>
                            <li className="mb-2"><Link to="/contact" className="footer-nav-link small">Contact</Link></li>
                        </ul>
                    </Col>
                    <Col lg={2} md={6}>
                        <h6 className="fw-800 text-white mb-3 uppercase tracking-wider" style={{ fontSize: '0.8rem' }}>Legal</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="footer-nav-link small">Privacy Policy</a></li>
                            <li className="mb-2"><a href="#" className="footer-nav-link small">Terms of Use</a></li>
                            <li className="mb-2"><a href="#" className="footer-nav-link small">Security</a></li>
                        </ul>
                    </Col>
                    <Col lg={3} md={6}>
                        <h6 className="fw-800 text-white mb-3 uppercase tracking-wider" style={{ fontSize: '0.8rem' }}>Contact Support</h6>
                        <p className="text-secondary small mb-1">Email: support@complaintpro.com</p>
                        <p className="text-secondary small mb-1">Direct: +1 (800) RESOLVE</p>
                        <p className="text-muted small italic">Response time: &lt; 24 Hours</p>
                    </Col>
                </Row>
                <hr className="my-5 opacity-5" />
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                    <p className="text-muted small mb-0">
                        &copy; {new Date().getFullYear()} ComplaintPro. All rights reserved.
                    </p>
                    <div className="d-flex align-items-center bg-alt px-3 py-1 rounded-pill">
                        <span className="text-muted small me-2">Crafted by</span>
                        <span className="fw-800 text-gradient small">Sanjit Das</span>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
