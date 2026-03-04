import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getInvoices } from '../services/api';
import { Search, Plus, Filter, MoreVertical, Eye } from 'lucide-react';

const InvoicesList = () => {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInvoices = async () => {
            try {
                const response = await getInvoices();
                setInvoices(response.data);
            } catch (err) {
                console.error('Failed to fetch invoices', err);
            } finally {
                setLoading(false);
            }
        };
        fetchInvoices();
    }, []);

    const getStatusStyle = (status) => {
        return status === 'PAID' ? 'badge badge-paid' : 'badge badge-draft';
    };

    const formatDate = (date) => new Date(date).toLocaleDateString();

    if (loading) return <div className="p-5 text-center"><div className="spinner-border text-primary" role="status"></div><p className="mt-3">Loading invoices...</p></div>;

    return (
        <div>
            {/* Header Section using bootstrap grid/flex */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold h3 mb-1">Invoices</h2>
                    <p className="text-muted small">Manage your billing and payment requests</p>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-secondary d-flex align-items-center gap-2">
                        <Filter size={18} />
                        Filter
                    </button>
                    <Link to="/invoices/new" className="btn btn-primary d-flex align-items-center gap-2 px-4 shadow-sm">
                        <Plus size={20} />
                        New Invoice
                    </Link>
                </div>
            </div>

            {/* Invoices Card/Table using bootstrap */}
            <div className="card border-0 shadow-sm p-0 overflow-hidden">
                <div className="table-responsive">
                    <table className="table mb-0 align-middle">
                        <thead>
                            <tr>
                                <th className="px-4">Invoice No.</th>
                                <th>Client Name</th>
                                <th>Due Date</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th className="text-end px-4">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.map((inv) => (
                                <tr key={inv._id}>
                                    <td className="px-4 fw-bold">#{inv.invoiceNumber}</td>
                                    <td>
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="bg-light text-dark rounded-3 d-flex align-items-center justify-content-center fw-bold small" style={{ width: '36px', height: '36px' }}>
                                                {inv.customerName.charAt(0)}
                                            </div>
                                            <span className="fw-semibold">{inv.customerName}</span>
                                        </div>
                                    </td>
                                    <td className="text-muted">{formatDate(inv.dueDate)}</td>
                                    <td className="fw-bold">${inv.total.toLocaleString()}</td>
                                    <td>
                                        <span className={getStatusStyle(inv.status)}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="text-end px-4">
                                        <Link to={`/invoices/${inv._id}`} className="btn btn-light rounded-2 px-3 py-2 btn-sm text-dark d-inline-flex align-items-center gap-2 border">
                                            <Eye size={16} />
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {invoices.length === 0 && (
                    <div className="p-5 text-center text-muted border-top">
                        No invoices found. Create your first invoice!
                    </div>
                )}
            </div>
        </div>
    );
};

export default InvoicesList;
