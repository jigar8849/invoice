import React from 'react';
import { Plus, CreditCard } from 'lucide-react';

const PaymentsSection = ({ payments, onAddPayment }) => {
    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Payment History</h3>
                <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={onAddPayment}>
                    <Plus size={18} />
                    Add Payment
                </button>
            </div>

            {payments?.length > 0 ? (
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Method</th>
                            <th style={{ textAlign: 'right' }}>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map((payment, index) => (
                            <tr key={index}>
                                <td>{formatDate(payment.paymentDate)}</td>
                                <td style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <CreditCard size={16} color="var(--text-muted)" />
                                    Card / Transfer
                                </td>
                                <td style={{ textAlign: 'right', fontWeight: '600', color: 'var(--success)' }}>
                                    +${payment.amount.toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    No payments recorded yet.
                </div>
            )}
        </div>
    );
};

export default PaymentsSection;
