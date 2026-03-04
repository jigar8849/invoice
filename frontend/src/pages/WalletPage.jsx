import React, { useState, useEffect } from 'react';
import { getRecentPayments, getStats } from '../services/api';
import { Wallet, ArrowUpRight, ArrowDownLeft, Clock, CreditCard, DollarSign } from 'lucide-react';

const WalletPage = () => {
    const [payments, setPayments] = useState([]);
    const [stats, setStats] = useState({ totalRevenue: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [payRes, statRes] = await Promise.all([
                    getRecentPayments(),
                    getStats()
                ]);
                setPayments(payRes.data);
                setStats(statRes.data);
            } catch (err) {
                console.error('Failed to fetch wallet data', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const formatDate = (date) => new Date(date).toLocaleDateString();

    if (loading) return <div className="p-5 text-center"><div className="spinner-border text-primary"></div><p className="mt-3">Updating wallet...</p></div>;

    return (
        <div className="container-fluid p-0">
            <div className="d-flex justify-content-between align-items-end mb-5">
                <div>
                    <h2 className="display-6 fw-bold mb-1">My Wallet</h2>
                    <p className="text-muted fw-semibold mb-0">Track your settlements and business cashflow</p>
                </div>
            </div>

            <div className="row g-4 mb-5">
                {/* Balance Card using Bootstrap's dark background and layout */}
                <div className="col-lg-8">
                    <div className="card h-100 border-0 shadow-lg text-white" style={{ background: 'linear-gradient(135deg, #111827 0%, #374151 100%)', minHeight: '260px', position: 'relative' }}>
                        <div className="card-body p-5 d-flex flex-column justify-content-between position-relative" style={{ zIndex: 2 }}>
                            <div>
                                <h6 className="text-uppercase small fw-bold text-muted opacity-75 mb-3" style={{ letterSpacing: '0.1rem' }}>Available Balance</h6>
                                <h1 className="display-3 fw-bold mb-4">${stats.totalRevenue.toLocaleString()}</h1>
                            </div>
                            <div className="d-flex justify-content-between align-items-end">
                                <div className="bg-white bg-opacity-10 p-3 rounded-3 d-flex align-items-center gap-3">
                                    <div className="bg-light bg-opacity-25 p-2 rounded-circle">
                                        <CreditCard size={20} />
                                    </div>
                                    <span className="fw-mono h5 m-0 mb-1">**** **** **** {Math.floor(1000 + Math.random() * 9000)}</span>
                                </div>
                                <div className="text-end text-muted small fw-bold opacity-50">
                                    Settlement Account
                                </div>
                            </div>
                        </div>
                        <div className="position-absolute translate-middle-y" style={{ right: '0', top: '50%', opacity: 0.05, transform: 'scale(2.5)' }}>
                            <Wallet size={200} />
                        </div>
                    </div>
                </div>

                {/* Cashflow Statistics Col */}
                <div className="col-lg-4">
                    <div className="card h-100 border-0 shadow-sm p-4">
                        <h5 className="fw-bold mb-4 border-bottom pb-3">Cashflow Stats</h5>
                        <div className="d-flex flex-column gap-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center gap-3">
                                    <div className="bg-success bg-opacity-10 p-2 rounded-circle text-success">
                                        <ArrowDownLeft size={18} />
                                    </div>
                                    <span className="fw-semibold">Total Revenue</span>
                                </div>
                                <span className="fw-bold text-success">+${stats.totalRevenue.toLocaleString()}</span>
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center gap-3">
                                    <div className="bg-info bg-opacity-10 p-2 rounded-circle text-info">
                                        <Clock size={18} />
                                    </div>
                                    <span className="fw-semibold">Pending Settlement</span>
                                </div>
                                <span className="fw-bold text-info">${(stats.pendingPayments || 0).toLocaleString()}</span>
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center gap-3">
                                    <div className="bg-danger bg-opacity-10 p-2 rounded-circle text-danger">
                                        <ArrowUpRight size={18} />
                                    </div>
                                    <span className="fw-semibold">Taxes & Fees</span>
                                </div>
                                <span className="fw-bold text-danger">-$0.00</span>
                            </div>
                            <hr className="my-2" />
                            <div className="d-flex justify-content-between align-items-center p-3 bg-light rounded-3">
                                <span className="fw-bold text-dark h6 m-0">Profit Growth</span>
                                <span className="fw-bold text-success small">+12.5%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transactions Activity Feed using Bootstrap table */}
            <div className="card border-0 shadow-sm p-4 overflow-hidden mb-5">
                <div className="d-flex justify-content-between align-items-center border-bottom pb-4 mb-3">
                    <h5 className="fw-bold mb-0">Recent Activity Feed</h5>
                </div>
                {payments.length > 0 ? (
                    <div className="table-responsive">
                        <table className="table align-middle">
                            <thead>
                                <tr>
                                    <th className="px-3">Source Client</th>
                                    <th className="text-center">Reference Date</th>
                                    <th className="text-center">Method</th>
                                    <th className="text-end px-3">Settlement Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {payments.map(tx => (
                                    <tr key={tx._id}>
                                        <td className="px-3 fw-bold text-dark">
                                            {tx.invoiceId?.customerName || 'Inbound'}
                                        </td>
                                        <td className="text-center text-muted">
                                            {formatDate(tx.paymentDate)}
                                        </td>
                                        <td className="text-center">
                                            <span className="badge badge-paid d-inline-flex align-items-center gap-2 px-3">
                                                <DollarSign size={14} /> Settlement
                                            </span>
                                        </td>
                                        <td className="text-end px-3 fw-bold text-success h5 mb-0">
                                            +${tx.amount.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-5 text-center text-muted h6 mb-0 py-5">
                        No transactions yet. Payment history will appear here.
                    </div>
                )}
            </div>
        </div>
    );
};

export default WalletPage;
