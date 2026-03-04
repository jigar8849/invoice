const mongoose = require('mongoose');
const Invoice = require('../models/Invoice');
const InvoiceLine = require('../models/InvoiceLine');

const seedData = async () => {
    try {
        const count = await Invoice.countDocuments();
        if (count > 0) {
            console.log('Database already has data, skipping seeding.');
            return;
        }

        console.log('Database empty. Seeding sample data...');

        // Create sample invoice
        const invoice = new Invoice({
            invoiceNumber: 'INV-2024-001',
            customerName: 'Acme Enterprise',
            issueDate: new Date('2024-08-01'),
            dueDate: new Date('2024-08-27'),
            status: 'DRAFT',
            total: 2000,
            amountPaid: 0,
            balanceDue: 2000,
            isArchived: false
        });

        const savedInvoice = await invoice.save();

        const lines = [
            {
                invoiceId: savedInvoice._id,
                description: 'Web Design',
                quantity: 2,
                unitPrice: 500,
                lineTotal: 1000
            },
            {
                invoiceId: savedInvoice._id,
                description: 'Rebranding',
                quantity: 1,
                unitPrice: 500,
                lineTotal: 500
            },
            {
                invoiceId: savedInvoice._id,
                description: 'Marketing SEO',
                quantity: 1,
                unitPrice: 500,
                lineTotal: 500
            }
        ];

        await InvoiceLine.insertMany(lines);
        console.log('Seeding completed successfully');
    } catch (error) {
        console.error('Seeding error:', error);
    }
};

module.exports = seedData;
