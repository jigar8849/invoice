const mongoose = require('mongoose');
const Invoice = require('./models/Invoice');
const InvoiceLine = require('./models/InvoiceLine');
require('dotenv').config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/invoice-db');
        console.log('Connected to MongoDB for seeding');

        // Clear existing data
        await Invoice.deleteMany({});
        await InvoiceLine.deleteMany({});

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
        console.log('Sample Invoice ID:', savedInvoice._id);

        process.exit();
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedData();
