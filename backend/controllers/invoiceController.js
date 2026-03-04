const Invoice = require('../models/Invoice');
const InvoiceLine = require('../models/InvoiceLine');
const Payment = require('../models/Payment');

// Get all Invoices
exports.getAllInvoices = async (req, res) => {
    try {
        const invoices = await Invoice.find().sort({ createdAt: -1 });
        res.status(200).json(invoices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Statistics for Dashboard
exports.getStats = async (req, res) => {
    try {
        const invoices = await Invoice.find().sort({ dueDate: 1 });
        const totalRevenue = invoices.reduce((sum, inv) => sum + inv.amountPaid, 0);
        const pendingPayments = invoices.reduce((sum, inv) => sum + inv.balanceDue, 0);
        const activeInvoicesCount = invoices.filter(inv => inv.status === 'DRAFT').length;

        // Unique: Actionable invoices (sorted by upcoming due date)
        const upcomingInvoices = invoices
            .filter(inv => inv.status === 'DRAFT')
            .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
            .slice(0, 4);

        // Unique: Distribution status
        const statusBreakdown = {
            paid: invoices.filter(inv => inv.status === 'PAID').length,
            draft: invoices.filter(inv => inv.status === 'DRAFT').length
        };

        res.status(200).json({
            totalRevenue,
            pendingPayments,
            activeInvoices: activeInvoicesCount,
            upcomingInvoices,
            statusBreakdown
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Recent Payments for Wallet
exports.getRecentPayments = async (req, res) => {
    try {
        const payments = await Payment.find()
            .populate('invoiceId', 'customerName')
            .sort({ paymentDate: -1 })
            .limit(5);
        res.status(200).json(payments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Invoice by ID
exports.getInvoiceById = async (req, res) => {
    try {
        const { id } = req.params;
        const invoice = await Invoice.findById(id);
        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }

        const lines = await InvoiceLine.find({ invoiceId: id });
        const payments = await Payment.find({ invoiceId: id });

        res.status(200).json({
            invoice,
            lines,
            payments
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add Payment
exports.addPayment = async (req, res) => {
    try {
        const { id } = req.params;
        const { amount } = req.body;

        const invoice = await Invoice.findById(id);
        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }

        // Validation
        if (!amount || amount <= 0) {
            return res.status(400).json({ message: 'Payment amount must be greater than 0' });
        }

        if (amount > invoice.balanceDue) {
            return res.status(400).json({ message: 'Payment amount cannot exceed balance due' });
        }

        // Create Payment
        const payment = new Payment({
            invoiceId: id,
            amount
        });
        await payment.save();

        // Update Invoice
        invoice.amountPaid += amount;
        invoice.balanceDue = invoice.total - invoice.amountPaid;

        if (invoice.balanceDue <= 0) {
            invoice.status = 'PAID';
        }

        await invoice.save();

        res.status(201).json({
            message: 'Payment recorded successfully',
            payment,
            invoice
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Archive Invoice
exports.archiveInvoice = async (req, res) => {
    try {
        const { invoiceId } = req.body;
        const invoice = await Invoice.findByIdAndUpdate(invoiceId, { isArchived: true }, { new: true });
        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }
        res.status(200).json({ message: 'Invoice archived', invoice });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Restore Invoice
exports.restoreInvoice = async (req, res) => {
    try {
        const { invoiceId } = req.body;
        const invoice = await Invoice.findByIdAndUpdate(invoiceId, { isArchived: false }, { new: true });
        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }
        res.status(200).json({ message: 'Invoice restored', invoice });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Optional: Helper to create invoice for testing
exports.createInvoice = async (req, res) => {
    try {
        const { invoiceNumber, customerName, issueDate, dueDate, lines, taxRate } = req.body;

        // Create invoice first to get ID
        const invoice = new Invoice({
            invoiceNumber,
            customerName,
            issueDate,
            dueDate,
            taxRate: Number(taxRate || 0)
        });

        const savedInvoice = await invoice.save();

        // Create lines
        let subtotal = 0;
        const linePromises = lines.map(line => {
            const lineTotal = line.quantity * line.unitPrice;
            const newLine = new InvoiceLine({
                invoiceId: savedInvoice._id,
                ...line,
                lineTotal
            });
            subtotal += lineTotal;
            return newLine.save();
        });

        await Promise.all(linePromises);

        // Update invoice with calculated totals
        const taxAmount = subtotal * (Number(taxRate || 0) / 100);
        const finalTotal = subtotal + taxAmount;

        savedInvoice.taxAmount = taxAmount;
        savedInvoice.total = finalTotal;
        savedInvoice.balanceDue = finalTotal;

        await savedInvoice.save();

        res.status(201).json(savedInvoice);
    } catch (error) {
        console.error('Error in createInvoice:', error);
        res.status(500).json({ message: error.message });
    }
};
