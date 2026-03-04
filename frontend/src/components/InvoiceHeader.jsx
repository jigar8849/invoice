import React from 'react';
import { Calendar, User, FileText } from 'lucide-react';

const InvoiceHeader = ({ invoice }) => {
    if (!invoice) return null;

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (
        <div className="card">
            <div className="invoice-header-row">
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Invoice Details</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Reference: {invoice.invoiceNumber}</p>
                </div>
                <div className="actions">
                    <span className={`badge ${invoice.status === 'PAID' ? 'badge-paid' : 'badge-draft'}`}>
                        {invoice.status}
                    </span>
                </div>
            </div>

            <div className="invoice-meta">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f3f4f6', padding: '0.75rem', borderRadius: '12px' }}>
                        <User size={20} color="var(--text-muted)" />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Bill to</p>
                        <p style={{ fontWeight: '600' }}>{invoice.customerName}</p>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f3f4f6', padding: '0.75rem', borderRadius: '12px' }}>
                        <Calendar size={20} color="var(--text-muted)" />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Issue Date</p>
                        <p style={{ fontWeight: '600' }}>{formatDate(invoice.issueDate)}</p>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f3f4f6', padding: '0.75rem', borderRadius: '12px' }}>
                        <FileText size={20} color="var(--text-muted)" />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Invoice number</p>
                        <p style={{ fontWeight: '600' }}>{invoice.invoiceNumber}</p>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f3f4f6', padding: '0.75rem', borderRadius: '12px' }}>
                        <Calendar size={20} color="var(--text-muted)" />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Due date</p>
                        <p style={{ fontWeight: '600' }}>{formatDate(invoice.dueDate)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceHeader;
