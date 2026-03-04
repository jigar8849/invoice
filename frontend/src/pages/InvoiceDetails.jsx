import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getInvoiceById, addPayment, archiveInvoice, restoreInvoice, getSettings } from '../services/api';
import {
    ArrowLeft, Archive, Printer,
    Send, CreditCard, Clock, CheckCircle,
    AlertCircle, Plus
} from 'lucide-react';

const InvoiceDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const fetchData = async () => {
        try {
            const [invoiceRes, settingsRes] = await Promise.all([
                getInvoiceById(id),
                getSettings()
            ]);
            setData(invoiceRes.data);
            setSettings(settingsRes.data);
            setPaymentAmount(invoiceRes.data.invoice.balanceDue);
        } catch (err) {
            console.error('Failed to fetch invoice details', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [id]);

    const handleAddPayment = async (e) => {
        e.preventDefault();
        if (!paymentAmount || paymentAmount <= 0) return;
        setSubmitting(true);
        try {
            await addPayment(id, Number(paymentAmount));
            await fetchData();
            const modalElement = document.getElementById('paymentModal');
            const modal = window.bootstrap.Modal.getInstance(modalElement);
            modal.hide();
        } catch (err) {
            alert(err.response?.data?.message || 'Payment failed');
        } finally {
            setSubmitting(false);
        }
    };

    const handleArchiveToggle = async () => {
        try {
            if (data.invoice.isArchived) {
                await restoreInvoice(id);
            } else {
                await archiveInvoice(id);
            }
            await fetchData();
        } catch (err) {
            console.error('Archive toggle failed', err);
        }
    };

    if (loading) return <div className="p-5 text-center"><div className="spinner-border text-primary"></div><p className="mt-3">Loading details...</p></div>;
    if (!data) return <div className="p-5 text-center text-danger">Invoice not found.</div>;

    const { invoice, lines, payments } = data;

    return (
        <div className="container-fluid p-0">
            {/* Action Bar Header */}
            <div className="d-flex justify-content-between align-items-center mb-5">
                <div className="d-flex align-items-center gap-3">
                    <Link to="/invoices" className="btn btn-outline-secondary btn-sm p-2 rounded-2">
                        <ArrowLeft size={18} />
                    </Link>
                    <div>
                        <h2 className="fw-bold h4 mb-0">Invoice #{invoice.invoiceNumber}</h2>
                        <p className="text-muted small m-0">Issued on {new Date(invoice.issueDate).toLocaleDateString()}</p>
                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-light d-flex align-items-center gap-2 border shadow-sm" onClick={() => window.print()}>
                        <Printer size={18} />
                        Print
                    </button>
                    <button onClick={handleArchiveToggle} className="btn btn-light d-flex align-items-center gap-2 border shadow-sm">
                        <Archive size={18} />
                        {invoice.isArchived ? 'Restore' : 'Archive'}
                    </button>
                    <button className="btn btn-primary d-flex align-items-center gap-2 px-4 shadow-sm">
                        <Send size={18} />
                        Send Invoice
                    </button>
                </div>
            </div>

            <div className="row g-4">
                {/* Main Invoice Information Card */}
                <div className="col-lg-8">
                    <div className="card shadow-sm border-0 p-4 mb-4">
                        <div className="d-flex justify-content-between border-bottom pb-4 mb-4">
                            <div>
                                <h6 className="text-muted text-uppercase mb-3 small fw-bold mt-2">Bill From</h6>
                                <p className="mb-0 fw-bold text-primary">{settings?.businessName || "Design Studio Pro"}</p>
                                <p className="text-muted small mb-1">{settings?.businessEmail || "hello@designstudiopro.com"}</p>
                                <p className="text-muted small">{settings?.businessAddress || "New York, USA"}</p>
                                {settings?.businessPhone && <p className="text-muted small">{settings.businessPhone}</p>}
                            </div>
                            <div className="text-end">
                                <h6 className="text-muted text-uppercase mb-3 small fw-bold mt-2">Bill To</h6>
                                <p className="mb-0 fw-bold text-dark h5">{invoice.customerName}</p>
                                <p className="text-muted small mb-1">{invoice.customerName.replace(' ', '.').toLowerCase()}@organization.com</p>
                                <span className={`badge ${invoice.status === 'PAID' ? 'badge-paid' : 'badge-draft'} mt-3`}>
                                    {invoice.status}
                                </span>
                            </div>
                        </div>

                        {/* Dates Row */}
                        <div className="row mb-5">
                            <div className="col-md-3">
                                <p className="small text-muted mb-1">Invoice ID</p>
                                <p className="fw-bold mb-0">#{invoice.invoiceNumber}</p>
                            </div>
                            <div className="col-md-3">
                                <p className="small text-muted mb-1">Issue Date</p>
                                <p className="fw-bold mb-0">{new Date(invoice.issueDate).toDateString()}</p>
                            </div>
                            <div className="col-md-3">
                                <p className="small text-muted mb-1">Due Date</p>
                                <p className="fw-bold mb-0">{new Date(invoice.dueDate).toDateString()}</p>
                            </div>
                            <div className="col-md-3">
                                <p className="small text-muted mb-1">Currency</p>
                                <p className="fw-bold mb-0">{settings?.currencySymbol || "$"} (USD)</p>
                            </div>
                        </div>

                        {/* Line Items Table */}
                        <div className="table-responsive">
                            <table className="table table-borderless">
                                <thead className="bg-light bg-opacity-10 border-bottom">
                                    <tr>
                                        <th style={{ width: '45%' }}>Description</th>
                                        <th className="text-center">Quantity</th>
                                        <th className="text-center">Rate</th>
                                        <th className="text-end">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lines.map((line) => (
                                        <tr key={line._id} className="border-bottom border-light">
                                            <td>{line.description}</td>
                                            <td className="text-center">{line.quantity}</td>
                                            <td className="text-center">${line.unitPrice.toLocaleString()}</td>
                                            <td className="text-end fw-bold">${line.lineTotal.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Totals Section */}
                        <div className="row justify-content-end mt-4">
                            <div className="col-md-5">
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Subtotal</span>
                                    <span>${(invoice.total - (invoice.taxAmount || 0)).toLocaleString()}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Tax ({invoice.taxRate || 0}%)</span>
                                    <span>${(invoice.taxAmount || 0).toLocaleString()}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-4 pt-3 border-top">
                                    <span className="h5 fw-bold m-0 text-dark">Total</span>
                                    <span className="h5 fw-bold m-0 text-dark">${invoice.total.toLocaleString()}</span>
                                </div>
                                <div className="bg-light p-3 rounded-2 text-center text-muted small">
                                    Thank you for your business!
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payment History Section */}
                    <div className="card shadow-sm border-0 p-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="fw-bold h6 mb-0 text-uppercase text-muted">Transaction History</h5>
                            {invoice.status !== 'PAID' && (
                                <button
                                    className="btn btn-outline-dark btn-sm d-flex align-items-center gap-1 py-2 px-3 fw-bold"
                                    data-bs-toggle="modal"
                                    data-bs-target="#paymentModal"
                                >
                                    <Plus size={16} />
                                    Add Payment
                                </button>
                            )}
                        </div>
                        {payments.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead>
                                        <tr>
                                            <th>Transaction ID</th>
                                            <th>Date</th>
                                            <th>Method</th>
                                            <th className="text-end">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.map(p => (
                                            <tr key={p._id}>
                                                <td className="small text-muted">TXN-{p._id.slice(-6)}</td>
                                                <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
                                                <td className="d-flex align-items-center gap-2">
                                                    <div className="bg-light rounded p-1"><CreditCard size={14} /></div>
                                                    <span className="small fw-semibold">Standard Transfer</span>
                                                </td>
                                                <td className="text-end fw-bold text-success">+${p.amount.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="bg-light rounded p-5 text-center text-muted">
                                No payments recorded yet for this invoice.
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column Summary + Badges */}
                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 p-4 mb-4 text-center">
                        <p className="text-muted h6 mb-3 text-uppercase small fw-bold">Balance Due</p>
                        <h2 className="display-6 fw-bold text-dark mb-4">${invoice.balanceDue.toLocaleString()}</h2>
                        <div className="d-grid gap-2">
                            {invoice.status !== 'PAID' ? (
                                <button className="btn btn-primary btn-lg rounded-3 py-3 shadow-none" data-bs-toggle="modal" data-bs-target="#paymentModal">
                                    Record Payment
                                </button>
                            ) : (
                                <div className="bg-success bg-opacity-10 text-success p-3 rounded-2 fw-bold h5 mb-0">
                                    Invoice Fully Paid
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 p-4 mb-4">
                        <h6 className="fw-bold mb-3">Timeline</h6>
                        <div className="timeline small d-flex flex-column gap-4 ps-1 pt-2">
                            <div className="d-flex gap-3 position-relative">
                                <div className="rounded-circle bg-success shadow-sm" style={{ width: '12px', height: '12px', flexShrink: 0, marginTop: '2px' }}></div>
                                <div>
                                    <p className="mb-0 fw-bold">Invoice Created</p>
                                    <p className="mb-0 text-muted">{new Date(invoice.createdAt).toLocaleString()}</p>
                                </div>
                            </div>
                            {payments.length > 0 && (
                                <div className="d-flex gap-3 position-relative">
                                    <div className="rounded-circle bg-primary shadow-sm" style={{ width: '12px', height: '12px', flexShrink: 0, marginTop: '2px' }}></div>
                                    <div>
                                        <p className="mb-0 fw-bold">Latest Payment</p>
                                        <p className="mb-0 text-muted">{new Date(payments[0].paymentDate).toLocaleString()}</p>
                                    </div>
                                </div>
                            )}
                            {invoice.status === 'PAID' && (
                                <div className="d-flex gap-3 position-relative">
                                    <div className="rounded-circle bg-dark shadow-sm" style={{ width: '12px', height: '12px', flexShrink: 0, marginTop: '2px' }}></div>
                                    <div>
                                        <p className="mb-0 fw-bold">Marked as Paid</p>
                                        <p className="mb-0 text-muted">Finalized by system</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bootstrap Modal for Payment */}
            <div className="modal fade" id="paymentModal" tabIndex="-1" aria-labelledby="paymentModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                        <div className="modal-header bg-dark text-white border-0 py-4 px-4">
                            <h5 className="modal-title fw-bold" id="paymentModalLabel">Record Payment</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={handleAddPayment}>
                            <div className="modal-body p-4">
                                <div className="mb-4 text-center">
                                    <p className="text-muted small mb-1">Enter amount for #{invoice.invoiceNumber}</p>
                                    <h4 className="fw-bold">Client: {invoice.customerName}</h4>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-uppercase text-muted">Amount to Pay ($)</label>
                                    <div className="input-group input-group-lg">
                                        <span className="input-group-text bg-white border-end-0">$</span>
                                        <input
                                            type="number"
                                            className="form-control border-start-0 ps-0"
                                            placeholder="0.00"
                                            value={paymentAmount}
                                            onChange={(e) => setPaymentAmount(e.target.value)}
                                            max={invoice.balanceDue}
                                            step="0.01"
                                            required
                                        />
                                    </div>
                                    <div className="d-flex justify-content-between mt-2 px-1">
                                        <span className="small text-muted">Outstanding: <strong>${invoice.balanceDue.toLocaleString()}</strong></span>
                                    </div>
                                </div>

                                <div className="bg-light rounded-3 p-3">
                                    <div className="d-flex items-center gap-2 text-muted mb-2">
                                        <Clock size={16} />
                                        <span className="small">The transaction will be recorded instantly.</span>
                                    </div>
                                    <div className="d-flex items-center gap-2 text-muted">
                                        <CheckCircle size={16} />
                                        <span className="small">Updates balance and invoice status automatically.</span>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer border-0 p-4 pt-0">
                                <button type="button" className="btn btn-light px-4 py-2 border rounded-3 fw-bold flex-grow-1" data-bs-dismiss="modal">Cancel</button>
                                <button type="submit" className="btn btn-primary px-4 py-2 rounded-3 fw-bold flex-grow-1" disabled={submitting}>
                                    {submitting ? 'Processing...' : 'Record Payment'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceDetails;
