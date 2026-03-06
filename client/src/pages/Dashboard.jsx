import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, Nav, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Dashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('lodge');
    const [complaints, setComplaints] = useState([]);
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('user')) || { firstName: 'User', lastName: '' };
        } catch {
            return { firstName: 'User', lastName: '' };
        }
    });
    const [formData, setFormData] = useState({
        category: 'Service Issue',
        priority: 'Low',
        subject: '',
        description: ''
    });
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState({ type: '', text: '' });

    // Edit states
    const [showEdit, setShowEdit] = useState(false);
    const [editData, setEditData] = useState(null);

    useEffect(() => {
        if (!user || !user._id) {
            navigate('/login');
            return;
        }
        if (user._id) {
            fetchComplaints();
        }
    }, [user, navigate]);

    const fetchComplaints = async () => {
        try {
            const res = await axios.get(`/api/complaints/${user._id}`);
            setComplaints(res.data);
        } catch (err) {
            console.error("Failed to fetch complaints");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleEditChange = (e) => {
        setEditData({ ...editData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg({ type: '', text: '' });
        try {
            await axios.post('/api/complaints', {
                ...formData,
                user: user._id
            });
            setMsg({ type: 'success', text: 'Grievance submitted successfully. Our premium support team will review it shortly.' });
            setFormData({ category: 'Service Issue', priority: 'Low', subject: '', description: '' });
            fetchComplaints();
            setActiveTab('history');
        } catch (err) {
            setMsg({ type: 'danger', text: 'System encounter an error. Please try again.' });
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this complaint?")) {
            try {
                await axios.delete(`/api/complaints/${id}`);
                setMsg({ type: 'success', text: 'Complaint deleted successfully.' });
                fetchComplaints();
            } catch (err) {
                setMsg({ type: 'danger', text: 'Failed to delete complaint.' });
            }
        }
    };

    const handleEditClick = (complaint) => {
        setEditData(complaint);
        setShowEdit(true);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.put(`/api/complaints/${editData._id}`, editData);
            setMsg({ type: 'success', text: 'Complaint updated successfully.' });
            setShowEdit(false);
            fetchComplaints();
        } catch (err) {
            console.error(err);
            setMsg({ type: 'danger', text: err.response?.data || 'Failed to update complaint.' });
        }
        setLoading(false);
    };

    return (
        <div className="d-flex flex-column min-vh-100 bg-alt">
            <Navigation />
            <Container className="py-5 flex-grow-1">
                <Row className="gy-4">
                    <Col lg={3}>
                        <Card className="border-0 shadow-sm rounded-4 overflow-hidden card-custom">
                            <Card.Body className="p-4">
                                <div className="text-center mb-4 pt-3">
                                    <div className="bg-primary-light text-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                                        {user.firstName ? user.firstName[0] : 'U'}{user.lastName ? user.lastName[0] : ''}
                                    </div>
                                    <h5 className="fw-800 mb-1">{user.firstName || 'User'} {user.lastName || ''}</h5>
                                    <Badge bg="primary-light" className="text-primary px-3 py-2 rounded-pill fw-700">Premium Member</Badge>
                                </div>
                                <hr className="opacity-10" />
                                <Nav variant="pills" className="flex-column gap-2 premium-nav" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                                    <Nav.Item>
                                        <Nav.Link eventKey="lodge" className="rounded-3 fw-700 p-3">
                                            <span className="me-2">📝</span> Lodge Complaint
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link eventKey="history" className="rounded-3 fw-700 p-3">
                                            <span className="me-2">🕒</span> Complaint History
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link eventKey="messages" className="rounded-3 fw-700 p-3">
                                            <span className="me-2">💬</span> Support Messages
                                        </Nav.Link>
                                    </Nav.Item>
                                </Nav>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col lg={9}>
                        <Card className="border-0 shadow-lg rounded-4 min-vh-50 overflow-hidden">
                            <Card.Body className="p-5">
                                {msg.text && (
                                    <div className={`alert alert-${msg.type} border-0 py-3 px-4 rounded-3 mb-4 shadow-sm fade show`}>
                                        <div className="d-flex align-items-center">
                                            <span className="me-3 fs-4">{msg.type === 'success' ? '✅' : '❌'}</span>
                                            <span className="fw-600">{msg.text}</span>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'lodge' && (
                                    <div className="animate-fade-in">
                                        <div className="mb-5">
                                            <h2 className="fw-800 text-dark mb-1 h3">Lodge a New Complaint</h2>
                                            <p className="text-secondary">Provide details about your issue for our priority support team.</p>
                                        </div>
                                        <Form onSubmit={handleSubmit}>
                                            <Row className="gy-4">
                                                <Col md={6}>
                                                    <Form.Group controlId="category">
                                                        <Form.Label className="fw-700 small text-uppercase mb-2">Service Category</Form.Label>
                                                        <Form.Select className="py-3 px-4 bg-alt border-0" value={formData.category} onChange={handleChange}>
                                                            <option>Service Issue</option>
                                                            <option>Product Defect</option>
                                                            <option>Billing Dispute</option>
                                                            <option>Technical Support</option>
                                                        </Form.Select>
                                                    </Form.Group>
                                                </Col>
                                                <Col md={6}>
                                                    <Form.Group controlId="priority">
                                                        <Form.Label className="fw-700 small text-uppercase mb-2">Priority Level</Form.Label>
                                                        <Form.Select className="py-3 px-4 bg-alt border-0" value={formData.priority} onChange={handleChange}>
                                                            <option>Low</option>
                                                            <option>Medium</option>
                                                            <option>High</option>
                                                            <option>Urgent</option>
                                                        </Form.Select>
                                                    </Form.Group>
                                                </Col>
                                                <Col md={12}>
                                                    <Form.Group controlId="subject">
                                                        <Form.Label className="fw-700 small text-uppercase mb-2">Issue Subject</Form.Label>
                                                        <Form.Control type="text" placeholder="e.g., Internet outage in my area" className="py-3 px-4 bg-alt border-0" required value={formData.subject} onChange={handleChange} />
                                                    </Form.Group>
                                                </Col>
                                                <Col md={12}>
                                                    <Form.Group controlId="description">
                                                        <Form.Label className="fw-700 small text-uppercase mb-2">Detailed Description</Form.Label>
                                                        <Form.Control as="textarea" rows={5} placeholder="Explain the problem in detail..." className="py-3 px-4 bg-alt border-0" required value={formData.description} onChange={handleChange} />
                                                    </Form.Group>
                                                </Col>
                                            </Row>
                                            <Button type="submit" className="btn-primary-custom w-100 py-3 border-0 mt-5 shadow-lg" disabled={loading}>
                                                {loading ? 'Processing Submission...' : 'Securely Submit Complaint'}
                                            </Button>
                                        </Form>
                                    </div>
                                )}

                                {activeTab === 'history' && (
                                    <div className="animate-fade-in">
                                        <div className="mb-5">
                                            <h2 className="fw-800 text-dark mb-1 h3">Complaint History</h2>
                                            <p className="text-secondary">View and track all your active and resolved cases.</p>
                                        </div>
                                        {complaints.length === 0 ? (
                                            <div className="text-center py-5">
                                                <div className="display-1 opacity-10 mb-3">📂</div>
                                                <h5 className="text-muted fw-700">No complaints found.</h5>
                                                <p className="text-secondary small">Lodged complaints will appear here.</p>
                                            </div>
                                        ) : (
                                            <div className="d-flex flex-column gap-3">
                                                {[...complaints].reverse().map(comp => (
                                                    <Card className="border-0 bg-alt rounded-4 p-2 transition-transform h-100" key={comp._id}>
                                                        <Card.Body className="p-3">
                                                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                                                                <div className="d-flex align-items-center">
                                                                    <div className="bg-white p-3 rounded-4 me-3 shadow-sm text-primary">📑</div>
                                                                    <div>
                                                                        <h6 className="fw-800 mb-1">{comp.subject}</h6>
                                                                        <div className="d-flex align-items-center gap-2">
                                                                            <span className="text-muted small fw-600">{new Date(comp.createdAt).toLocaleDateString()}</span>
                                                                            <span className="text-muted opacity-50">•</span>
                                                                            <span className="text-primary small fw-800 uppercase tracking-tighter" style={{ fontSize: '0.7rem' }}>{comp.category}</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="d-flex align-items-center gap-3">
                                                                    <Badge className={`px-4 py-2 rounded-pill fw-800 ${comp.status === 'Pending' ? 'bg-warning text-dark' : comp.status === 'In Progress' ? 'bg-primary text-white' : 'bg-success text-white'}`}>
                                                                        {comp.status}
                                                                    </Badge>
                                                                    <div className="d-flex gap-2">
                                                                        <Button variant="outline-primary" size="sm" className="rounded-3 border-2" onClick={() => handleEditClick(comp)}>✏️</Button>
                                                                        <Button variant="outline-danger" size="sm" className="rounded-3 border-2" onClick={() => handleDelete(comp._id)}>🗑️</Button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </Card.Body>
                                                    </Card>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}

                                {activeTab === 'messages' && (
                                    <div className="text-center py-5 animate-fade-in">
                                        <div className="display-1 opacity-10 mb-4">🔔</div>
                                        <h4 className="fw-800 text-dark mb-2">Inbox is empty</h4>
                                        <p className="text-secondary">Official messages from support agents will appear here.</p>
                                    </div>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            {/* Edit Modal */}
            <Modal show={showEdit} onHide={() => setShowEdit(false)} centered className="premium-modal">
                <Modal.Header closeButton className="border-0 px-4 pt-4">
                    <Modal.Title className="fw-800 h4">Update Your Grievance</Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4 pb-4">
                    {editData && (
                        <Form onSubmit={handleUpdate}>
                            <Form.Group className="mb-3" controlId="subject">
                                <Form.Label className="fw-700 small text-uppercase">Subject</Form.Label>
                                <Form.Control type="text" className="py-2 px-3 bg-alt border-0" value={editData.subject} onChange={handleEditChange} required />
                            </Form.Group>
                            <Form.Group className="mb-4" controlId="description">
                                <Form.Label className="fw-700 small text-uppercase">Description</Form.Label>
                                <Form.Control as="textarea" rows={5} className="py-2 px-3 bg-alt border-0" value={editData.description} onChange={handleEditChange} required />
                            </Form.Group>
                            <Button type="submit" className="btn-primary-custom w-100 py-2 border-0 shadow-lg" disabled={loading}>
                                {loading ? 'Updating...' : 'Confirm Update'}
                            </Button>
                        </Form>
                    )}
                </Modal.Body>
            </Modal>

            <Footer />
        </div>
    );
};

export default Dashboard;
