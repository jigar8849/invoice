import React, { useState } from 'react';
import { X } from 'lucide-react';

const AddPaymentModal = ({ isOpen, onClose, onSubmit, balanceDue }) => {
    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);

        if (isNaN(numAmount) || numAmount <= 0) {
            setError('Please enter a valid amount greater than 0');
            return;
        }

        if (numAmount > balanceDue) {
            setError(`Amount cannot exceed balance due: $${balanceDue.toLocaleString()}`);
            return;
        }

        onSubmit(numAmount);
        setAmount('');
        setError('');
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h2>Record Payment</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                        <X size={24} color="var(--text-muted)" />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Amount (USD)</label>
                        <input
                            type="number"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            max={balanceDue}
                            step="0.01"
                            autoFocus
                        />
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                            Remaining Balance: ${balanceDue.toLocaleString()}
                        </p>
                    </div>

                    {error && (
                        <p style={{ color: 'var(--danger)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                            {error}
                        </p>
                    )}

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                            Confirm Payment
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddPaymentModal;
