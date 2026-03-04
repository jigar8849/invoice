import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createInvoice, getSettings } from '../services/api';
import { Plus, Trash2, ArrowLeft, Save, AlertCircle } from 'lucide-react';

const NewInvoice = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
        customerName: '',
        issueDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
        taxRate: 0,
        lines: [{ description: '', quantity: 1, unitPrice: 0 }]
    });

    useEffect(() => {
        const fetchDefaults = async () => {
            try {
                const response = await getSettings();
                if (response.data) {
                    setFormData(prev => ({
                        ...prev,
                        taxRate: response.data.taxRate || 0
                    }));
                }
            } catch (err) {
                console.error('Failed to fetch default settings', err);
            } finally {
                setInitialLoading(false);
            }
        };
        fetchDefaults();
    }, []);

    const handleLineChange = (index, field, value) => {
        const newLines = [...formData.lines];
        newLines[index][field] = value;
        setFormData({ ...formData, lines: newLines });
    };

    const addLine = () => {
        setFormData({
            ...formData,
            lines: [...formData.lines, { description: '', quantity: 1, unitPrice: 0 }]
        });
    };

    const removeLine = (index) => {
        if (formData.lines.length === 1) return;
        const newLines = formData.lines.filter((_, i) => i !== index);
        setFormData({ ...formData, lines: newLines });
    };

    const calculateSubtotal = () => {
        return formData.lines.reduce((sum, line) => sum + (line.quantity * line.unitPrice), 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await createInvoice(formData);
            navigate(`/invoices/${response.data._id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create invoice. Check your inputs.');
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) return <div className="p-5 text-center"><div className="spinner-border text-primary"></div></div>;

    return (
        <div className="container p-0">
            {/* Header using bootstrap */}
            <div className="d-flex align-items-center justify-content-between mb-4">
                <div className="d-flex align-items-center gap-3">
                    <Link to="/invoices" className="btn btn-outline-secondary btn-sm p-2 rounded-2">
                        <ArrowLeft size={18} />
                    </Link>
                    <div>
                        <h2 className="fw-bold h3 mb-0">Create New Invoice</h2>
                        <p className="text-muted small m-0">Fill in the details for your new billing request</p>
                    </div>
                </div>
                <button
                    type="submit"
                    form="invoice-form"
                    className="btn btn-primary px-5 shadow-sm d-flex align-items-center gap-2 py-2"
                    disabled={loading}
                >
                    <Save size={18} />
                    {loading ? 'Saving...' : 'Save Invoice'}
                </button>
            </div>

            {error && (
                <div className="alert alert-danger d-flex align-items-center gap-2 mb-4 border-0 shadow-sm rounded-3">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <form id="invoice-form" onSubmit={handleSubmit} className="row g-4">
                {/* Information Segment */}
                <div className="col-lg-8">
                    <div className="card shadow-sm border-0 mb-4 p-4">
                        <h5 className="fw-bold border-bottom pb-3 mb-4">Invoice Details</h5>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label small fw-semibold text-muted">Invoice Number</label>
                                <input
                                    type="text"
                                    className="form-control bg-light"
                                    value={formData.invoiceNumber}
                                    onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-semibold text-muted">Customer Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g. Acme Enterprise"
                                    value={formData.customerName}
                                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-semibold text-muted">Issue Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={formData.issueDate}
                                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-semibold text-muted">Due Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={formData.dueDate}
                                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-semibold text-muted">Tax Rate (%)</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="e.g. 10"
                                    value={formData.taxRate}
                                    onChange={(e) => setFormData({ ...formData, taxRate: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 p-4">
                        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
                            <h5 className="fw-bold m-0">Line Items</h5>
                            <button type="button" onClick={addLine} className="btn btn-light btn-sm d-flex align-items-center gap-1">
                                <Plus size={16} />
                                Add Item
                            </button>
                        </div>
                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th style={{ width: '45%' }}>Description</th>
                                        <th className="text-center">Qty</th>
                                        <th className="text-center">Unit Price</th>
                                        <th className="text-end">Total</th>
                                        <th className="text-end"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {formData.lines.map((line, index) => (
                                        <tr key={index}>
                                            <td className="ps-0 border-0">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Item Name"
                                                    value={line.description}
                                                    onChange={(e) => handleLineChange(index, 'description', e.target.value)}
                                                    required
                                                />
                                            </td>
                                            <td className="border-0 text-center">
                                                <input
                                                    type="number"
                                                    className="form-control text-center mx-auto"
                                                    style={{ width: '70px' }}
                                                    value={line.quantity}
                                                    onChange={(e) => handleLineChange(index, 'quantity', Number(e.target.value))}
                                                    required
                                                />
                                            </td>
                                            <td className="border-0 text-center">
                                                <input
                                                    type="number"
                                                    className="form-control text-center mx-auto"
                                                    style={{ width: '100px' }}
                                                    value={line.unitPrice}
                                                    onChange={(e) => handleLineChange(index, 'unitPrice', Number(e.target.value))}
                                                    required
                                                />
                                            </td>
                                            <td className="border-0 text-end fw-bold pt-3 pe-0">
                                                ${(line.quantity * line.unitPrice).toLocaleString()}
                                            </td>
                                            <td className="border-0 text-end pe-0">
                                                <button type="button" onClick={() => removeLine(index)} className="btn btn-link text-danger p-0" title="Remove">
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h5 className="fw-bold border-bottom pb-3 mb-4">Summary</h5>
                        <div className="d-flex justify-content-between mb-3 text-muted">
                            <span>Subtotal</span>
                            <span className="fw-semibold">${calculateSubtotal().toLocaleString()}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3 text-muted">
                            <span>Tax ({formData.taxRate}%)</span>
                            <span className="fw-semibold">${(calculateSubtotal() * (formData.taxRate / 100)).toLocaleString()}</span>
                        </div>
                        <hr className="my-4" />
                        <div className="d-flex justify-content-between align-items-center mb-5">
                            <span className="h6 fw-bold m-0">Grand Total</span>
                            <span className="h4 fw-bold m-0 text-dark">
                                ${(calculateSubtotal() + (calculateSubtotal() * (formData.taxRate / 100))).toLocaleString()}
                            </span>
                        </div>

                        <div className="bg-light rounded-3 p-3 mb-auto">
                            <p className="small text-muted mb-0">
                                This invoice will be published with a status of <strong>DRAFT</strong>.
                                You can add payments once it's saved.
                            </p>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default NewInvoice;
