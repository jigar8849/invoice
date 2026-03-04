import React, { useState, useEffect } from 'react';
import { getStats } from '../services/api';
import { TrendingUp, FileText, CreditCard, ArrowRight, Calendar, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalRevenue: 0,
        pendingPayments: 0,
        activeInvoices: 0,
        upcomingInvoices: [],
        statusBreakdown: { paid: 0, draft: 0 }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await getStats();
                setStats(response.data);
            } catch (err) {
                console.error('Failed to fetch dashboard stats', err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' });

    if (loading) return <div className="p-5 text-center"><div className="spinner-border text-primary"></div><p className="mt-3">Loading business insights...</p></div>;

    return (
        <div className="container-fluid p-0">
            <div className="d-flex justify-content-between align-items-end mb-5">
                <div>
                    <h2 className="display-6 fw-bold mb-1" style={{ letterSpacing: '-0.02em' }}>Dashboard</h2>
                    <p className="text-muted fw-semibold mb-0">Overview of your billing and collection performance</p>
                </div>
                <Link to="/invoices/new" className="btn btn-primary d-flex align-items-center gap-2 px-4 shadow-sm py-2">
                    <span>Create New Invoice</span>
                    <ArrowRight size={18} />
                </Link>
            </div>

            {/* Main Stats Grid using Bootstrap row/col */}
            <div className="row g-4 mb-5">
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm p-4" style={{ borderLeft: '5px solid #059669' }}>
                        <div className="d-flex align-items-center gap-3">
                            <div className="bg-success bg-opacity-10 p-3 rounded-4">
                                <TrendingUp size={24} color="#059669" />
                            </div>
                            <div>
                                <p className="small text-muted fw-bold text-uppercase mb-1" style={{ letterSpacing: '0.05rem' }}>Total Revenue</p>
                                <h3 className="h2 fw-bold mb-0">${stats.totalRevenue.toLocaleString()}</h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm p-4" style={{ borderLeft: '5px solid #2563eb' }}>
                        <div className="d-flex align-items-center gap-3">
                            <div className="bg-primary bg-opacity-10 p-3 rounded-4">
                                <FileText size={24} color="#2563eb" />
                            </div>
                            <div>
                                <p className="small text-muted fw-bold text-uppercase mb-1" style={{ letterSpacing: '0.05rem' }}>Open Invoices</p>
                                <h3 className="h2 fw-bold mb-0">{stats.activeInvoices}</h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm p-4" style={{ borderLeft: '5px solid #dc2626' }}>
                        <div className="d-flex align-items-center gap-3">
                            <div className="bg-danger bg-opacity-10 p-3 rounded-4">
                                <CreditCard size={24} color="#dc2626" />
                            </div>
                            <div>
                                <p className="small text-muted fw-bold text-uppercase mb-1" style={{ letterSpacing: '0.05rem' }}>Receivables</p>
                                <h3 className="h2 fw-bold mb-0">${stats.pendingPayments.toLocaleString()}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {/* Upcoming List Section */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm overflow-hidden p-0">
                        <div className="card-header bg-white p-4 border-0 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Upcoming Deadlines</h5>
                            <Calendar size={20} className="text-muted" />
                        </div>
                        <div className="table-responsive">
                            <table className="table align-middle mb-0">
                                <thead className="bg-light bg-opacity-50 border-bottom border-top">
                                    <tr>
                                        <th className="px-4">Customer</th>
                                        <th>Due Date</th>
                                        <th>Remaining</th>
                                        <th className="text-end px-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.upcomingInvoices.length > 0 ? (
                                        stats.upcomingInvoices.map((inv) => {
                                            const isOverdue = new Date(inv.dueDate) < new Date();
                                            return (
                                                <tr key={inv._id}>
                                                    <td className="px-4 fw-semibold text-dark">{inv.customerName}</td>
                                                    <td>
                                                        <span style={{ color: isOverdue ? 'var(--bs-danger)' : 'inherit', fontWeight: isOverdue ? '700' : '400' }}>
                                                            {formatDate(inv.dueDate)} {isOverdue && <span className="small text-uppercase ms-1">(Overdue)</span>}
                                                        </span>
                                                    </td>
                                                    <td className="fw-bold text-danger">${inv.balanceDue.toLocaleString()}</td>
                                                    <td className="text-end px-4">
                                                        <Link to={`/invoices/${inv._id}`} className="btn btn-outline-dark btn-sm rounded-pill px-3">
                                                            View
                                                        </Link>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center p-5 text-muted">Success! All deadlines are currently handled.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-3 text-center border-top">
                            <Link to="/invoices" className="btn btn-link btn-sm text-dark fw-bold text-decoration-none p-0">Show All Records</Link>
                        </div>
                    </div>
                </div>

                {/* Right Breakdown Column */}
                <div className="col-lg-4 d-flex flex-column gap-4">
                    <div className="card border-0 shadow-sm bg-dark text-white p-4">
                        <h5 className="h6 fw-bold mb-4 text-uppercase fw-normal opacity-75">Revenue Performance</h5>
                        <div className="progress mb-3 bg-secondary bg-opacity-25" style={{ height: '12px' }}>
                            <div
                                className="progress-bar rounded"
                                style={{ width: `${(stats.statusBreakdown.paid / (stats.statusBreakdown.paid + stats.statusBreakdown.draft || 1)) * 100}%` }}
                            ></div>
                        </div>
                        <div className="d-flex justify-content-between small fw-semibold">
                            <div className="d-flex align-items-center gap-2">
                                <div className="bg-primary rounded-circle" style={{ width: '8px', height: '8px' }}></div>
                                <span>Paid Invoices: {stats.statusBreakdown.paid}</span>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <div className="bg-secondary rounded-circle" style={{ width: '8px', height: '8px' }}></div>
                                <span>Draft: {stats.statusBreakdown.draft}</span>
                            </div>
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm p-4 bg-info bg-opacity-10 border border-info border-opacity-25">
                        <div className="d-flex align-items-center gap-3 mb-3">
                            <AlertCircle size={22} className="text-info" />
                            <h6 className="fw-bold m-0 text-dark">Optimization Tip</h6>
                        </div>
                        <p className="small text-muted mb-0 leading-relaxed">
                            Follow up with customers whose invoices are **overdue** immediately to reduce your DSO (Days Sales Outstanding) and increase operational cashflow.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
