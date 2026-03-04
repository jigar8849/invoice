import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api'
});

// Invoices
export const getInvoices = () => api.get('/invoices');
export const getInvoiceById = (id) => api.get(`/invoices/${id}`);
export const getStats = () => api.get('/invoices/stats');
export const getRecentPayments = () => api.get('/invoices/payments/recent');
export const createInvoice = (data) => api.post('/invoices', data);
export const addPayment = (id, amount) => api.post(`/invoices/${id}/payments`, { amount });
export const archiveInvoice = (invoiceId) => api.post(`/invoices/archive`, { invoiceId });
export const restoreInvoice = (invoiceId) => api.post(`/invoices/restore`, { invoiceId });

// Settings
export const getSettings = () => api.get('/settings');
export const updateSettings = (data) => api.put('/settings', data);

export default api;
