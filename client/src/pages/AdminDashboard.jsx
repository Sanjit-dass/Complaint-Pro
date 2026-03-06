import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import axios from 'axios';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }
        const fetchAllComplaints = async () => {
            try {
                const res = await axios.get('/api/complaints');
                setComplaints(res.data);
            } catch (err) {
                console.error("Failed to fetch all complaints");
            }
            setLoading(false);
        };
        fetchAllComplaints();
    }, []);

    const barData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Resolved',
                data: [12, 19, 3, 5, 2, 3],
                backgroundColor: '#2563eb',
                borderRadius: 8,
            },
            {
                label: 'Pending',
                data: [2, 3, 20, 5, 1, 4],
                backgroundColor: '#94a3b8',
                borderRadius: 8,
            },
        ],
    };

    const doughnutData = {
        labels: ['Service', 'Product', 'Billing'],
        datasets: [
            {
                label: '# of Complaints',
                data: [
                    complaints.filter(c => c.category === 'Service Issue').length || 12,
                    complaints.filter(c => c.category === 'Product Defect').length || 19,
                    complaints.filter(c => c.category === 'Billing Dispute').length || 3
                ],
                backgroundColor: ['#2563eb', '#7c3aed', '#f59e0b'],
                borderWidth: 0,
                hoverOffset: 20
            },
        ],
    };

    const stats = [
        { label: 'Total Volume', value: complaints.length, sub: 'All lifetime cases', color: 'primary' },
        { label: 'Resolution Rate', value: '72%', sub: '+12% from last month', color: 'success' },
        { label: 'Pending Response', value: complaints.filter(c => c.status === 'Pending').length, sub: 'Awaiting first touch', color: 'warning' },
        { label: 'Avg Speed', value: '18.4h', sub: 'Resolution time', color: 'accent' }
    ];

    return (
        <div className="d-flex flex-column min-vh-100 bg-alt">
            <Navigation />
            <Container fluid className="py-5 flex-grow-1 px-lg-5">
                <Row className="mb-5 align-items-end gy-3">
                    <Col md={8}>
                        <div className="badge bg-primary-light text-primary px-3 py-2 rounded-pill mb-3 fw-700 uppercase tracking-widest" style={{ fontSize: '0.7rem' }}>ADMINISTRATION</div>
                        <h2 className="fw-800 text-dark display-6 tracking-tight mb-1">Command <span className="text-gradient">Center</span></h2>
                        <p className="text-secondary fs-5 mb-0">Intellectual overview of system performance and case management.</p>
                    </Col>
                    <Col md={4} className="text-md-end">
                        <Button className="btn-primary-custom border-0 shadow-sm px-4">Generate Report</Button>
                    </Col>
                </Row>

                {/* Analytics Section */}
                <Row className="mb-5 gy-4">
                    {stats.map((stat, i) => (
                        <Col xl={3} md={6} key={i}>
                            <Card className="border-0 shadow-sm rounded-4 p-3 card-custom h-100">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <span className="text-muted small fw-700 text-uppercase tracking-wider">{stat.label}</span>
                                    <div className={`p-2 rounded-3 bg-${stat.color}-light text-${stat.color}`}>📊</div>
                                </div>
                                <h2 className="fw-800 display-5 mb-1">{stat.value}</h2>
                                <p className="text-secondary small mb-0 fw-600">{stat.sub}</p>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <Row className="mb-5 gy-4">
                    <Col lg={8}>
                        <Card className="border-0 shadow-sm p-4 h-100 rounded-4">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="fw-800 mb-0">Performance Trends</h5>
                                <select className="form-select border-0 bg-alt py-2 fw-700 small" style={{ width: '150px' }}>
                                    <option>Last 6 Months</option>
                                    <option>Last Quarter</option>
                                </select>
                            </div>
                            <div style={{ height: '350px' }}>
                                <Bar data={barData} options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20, font: { weight: '700' } } } },
                                    scales: { x: { grid: { display: false } }, y: { border: { dash: [5, 5] }, grid: { color: '#f1f5f9' } } }
                                }} />
                            </div>
                        </Card>
                    </Col>
                    <Col lg={4}>
                        <Card className="border-0 shadow-sm p-4 h-100 rounded-4">
                            <h5 className="fw-800 mb-4">Category Distribution</h5>
                            <div style={{ height: '300px', position: 'relative' }}>
                                <Doughnut data={doughnutData} options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    cutout: '75%',
                                    plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20, font: { weight: '700' } } } }
                                }} />
                                <div className="position-absolute top-50 start-50 translate-middle text-center">
                                    <h3 className="fw-800 mb-0">{complaints.length}</h3>
                                    <small className="text-muted fw-700 uppercase tracking-tighter" style={{ fontSize: '0.6rem' }}>Total Cases</small>
                                </div>
                            </div>
                        </Card>
                    </Col>
                </Row>

                {/* Complaints Table */}
                <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
                    <Card.Header className="bg-white border-0 py-4 px-4">
                        <div className="d-flex justify-content-between align-items-center">
                            <h5 className="fw-800 mb-0">Real-time Activity Feed</h5>
                            <div className="d-flex gap-2">
                                <Form.Control type="text" placeholder="Search ID or User..." className="bg-alt border-0 py-2 small" style={{ width: '250px' }} />
                                <Button variant="outline-primary" className="fw-700 px-4 border-2 small d-none d-md-block">Filter</Button>
                            </div>
                        </div>
                    </Card.Header>
                    <Table hover responsive className="mb-0 align-middle admin-table">
                        <thead className="bg-alt">
                            <tr>
                                <th className="px-4 py-3 border-0 small fw-800 text-muted uppercase">Case ID</th>
                                <th className="py-3 border-0 small fw-800 text-muted uppercase">Client</th>
                                <th className="py-3 border-0 small fw-800 text-muted uppercase">Incident</th>
                                <th className="py-3 border-0 small fw-800 text-muted uppercase">Severity</th>
                                <th className="py-3 border-0 small fw-800 text-muted uppercase">Status</th>
                                <th className="py-3 border-0 small fw-800 text-muted uppercase text-end px-4">Management</th>
                            </tr>
                        </thead>
                        <tbody className="border-0">
                            {complaints.length === 0 ? (
                                <tr><td colSpan="6" className="text-center py-5 text-muted fw-700">No active cases reported.</td></tr>
                            ) : (
                                complaints.slice(0, 5).map((comp) => (
                                    <tr key={comp._id}>
                                        <td className="px-4 py-4 fw-800 text-primary small">#{comp._id.slice(-6).toUpperCase()}</td>
                                        <td className="py-4 fw-700 text-dark">User System</td>
                                        <td className="py-4">
                                            <div className="fw-800 mb-0">{comp.subject}</div>
                                            <div className="text-muted small">{comp.category}</div>
                                        </td>
                                        <td className="py-4">
                                            <Badge className={`px-3 py-2 rounded-2 ${comp.priority === 'High' || comp.priority === 'Urgent' ? 'bg-danger-light text-danger' : 'bg-primary-light text-primary'}`}>
                                                {comp.priority}
                                            </Badge>
                                        </td>
                                        <td className="py-4">
                                            <div className="d-flex align-items-center gap-2">
                                                <div className={`rounded-circle bg-${comp.status === 'Pending' ? 'warning' : 'success'}`} style={{ width: '8px', height: '8px' }}></div>
                                                <span className="fw-800 small">{comp.status}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-end px-4">
                                            <Button size="sm" className="btn-primary-custom border-0 py-2 px-3 small">Assign Case</Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </Table>
                </Card>
            </Container>
            <Footer />
        </div>
    );
};

export default AdminDashboard;
