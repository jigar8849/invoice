import React from 'react';

const LineItemsTable = ({ lines, invoice }) => {
    return (
        <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Invoice Items</h3>
            <table>
                <thead>
                    <tr>
                        <th>Description</th>
                        <th>QTY</th>
                        <th>Rate</th>
                        <th style={{ textAlign: 'right' }}>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {lines?.map((line, index) => (
                        <tr key={index}>
                            <td>{line.description}</td>
                            <td>{line.quantity}</td>
                            <td>${line.unitPrice.toLocaleString()}</td>
                            <td style={{ textAlign: 'right', fontWeight: '600' }}>
                                ${line.lineTotal.toLocaleString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="totals-section">
                <table className="totals-table">
                    <tbody>
                        <tr>
                            <td>Subtotal</td>
                            <td style={{ textAlign: 'right' }}>${invoice?.total.toLocaleString()}</td>
                        </tr>
                        <tr>
                            <td>Amount Paid</td>
                            <td style={{ textAlign: 'right', color: 'var(--success)' }}>
                                -${invoice?.amountPaid.toLocaleString()}
                            </td>
                        </tr>
                        <tr className="total-row">
                            <td>Balance Due</td>
                            <td style={{ textAlign: 'right' }}>${invoice?.balanceDue.toLocaleString()}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LineItemsTable;
