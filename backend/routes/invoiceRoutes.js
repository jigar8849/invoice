const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoiceController');

// GET /api/invoices
router.get('/', invoiceController.getAllInvoices);

// GET /api/invoices/stats
router.get('/stats', invoiceController.getStats);

// GET /api/invoices/payments/recent
router.get('/payments/recent', invoiceController.getRecentPayments);

// GET /api/invoices/:id
router.get('/:id', invoiceController.getInvoiceById);

// POST /api/invoices/:id/payments
router.post('/:id/payments', invoiceController.addPayment);

// POST /api/invoices/archive
router.post('/archive', invoiceController.archiveInvoice);

// POST /api/invoices/restore
router.post('/restore', invoiceController.restoreInvoice);

// Helper route to create invoice
router.post('/', invoiceController.createInvoice);

module.exports = router;
