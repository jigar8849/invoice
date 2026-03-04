import React, { useState, useEffect } from 'react';
import { getSettings, updateSettings } from '../services/api';
import { Save, Building, Mail, MapPin, Phone, DollarSign, Percent, CheckCircle, AlertCircle } from 'lucide-react';

const Settings = () => {
    const [formData, setFormData] = useState({
        businessName: '',
        businessEmail: '',
        businessAddress: '',
        businessPhone: '',
        currencySymbol: '$',
        taxRate: 0
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await getSettings();
                setFormData(response.data);
            } catch (err) {
                console.error('Failed to fetch settings', err);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });
        try {
            await updateSettings(formData);
            setMessage({ type: 'success', text: 'Settings updated successfully!' });
        } catch (err) {
            setMessage({ type: 'danger', text: 'Failed to update settings.' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-5 text-center"><div className="spinner-border text-primary"></div><p className="mt-3">Loading settings...</p></div>;

    return (
        <div className="container-fluid p-0">
            <div className="mb-5">
                <h2 className="display-6 fw-bold mb-1">Settings</h2>
                <p className="text-muted fw-semibold mb-0">Manage your business profile and invoice defaults</p>
            </div>

            {message.text && (
                <div className={`alert alert-${message.type} d-flex align-items-center gap-2 mb-4 border-0 shadow-sm rounded-3`}>
                    {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="row g-4">
                <div className="col-lg-8">
                    <div className="card shadow-sm border-0 p-4 mb-4">
                        <h5 className="fw-bold border-bottom pb-3 mb-4 d-flex align-items-center gap-2">
                            <Building size={20} className="text-primary" />
                            Business Information
                        </h5>
                        <div className="row g-3">
                            <div className="col-md-12">
                                <label className="form-label small fw-bold text-muted text-uppercase">Legal Business Name</label>
                                <input
                                    type="text"
                                    className="form-control form-control-lg"
                                    value={formData.businessName}
                                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted text-uppercase">Email Address</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0"><Mail size={18} /></span>
                                    <input
                                        type="email"
                                        className="form-control border-start-0"
                                        value={formData.businessEmail}
                                        onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted text-uppercase">Phone Number</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0"><Phone size={18} /></span>
                                    <input
                                        type="text"
                                        className="form-control border-start-0"
                                        value={formData.businessPhone}
                                        onChange={(e) => setFormData({ ...formData, businessPhone: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <label className="form-label small fw-bold text-muted text-uppercase">Business Address</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0"><MapPin size={18} /></span>
                                    <textarea
                                        className="form-control border-start-0"
                                        rows="3"
                                        value={formData.businessAddress}
                                        onChange={(e) => setFormData({ ...formData, businessAddress: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 p-4">
                        <h5 className="fw-bold border-bottom pb-3 mb-4 d-flex align-items-center gap-2">
                            <DollarSign size={20} className="text-primary" />
                            Financial Defaults
                        </h5>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted text-uppercase">Default Currency</label>
                                <select
                                    className="form-select"
                                    value={formData.currencySymbol}
                                    onChange={(e) => setFormData({ ...formData, currencySymbol: e.target.value })}
                                >
                                    <option value="$">US Dollar ($)</option>
                                    <option value="€">Euro (€)</option>
                                    <option value="£">Pound (£)</option>
                                    <option value="₹">Rupee (₹)</option>
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted text-uppercase">Default Tax Rate (%)</label>
                                <div className="input-group">
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={formData.taxRate}
                                        onChange={(e) => setFormData({ ...formData, taxRate: e.target.value })}
                                    />
                                    <span className="input-group-text bg-light"><Percent size={18} /></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 p-4">
                        <h5 className="fw-bold mb-4">Actions</h5>
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg w-100 py-3 shadow-none d-flex align-items-center justify-content-center gap-2"
                            disabled={saving}
                        >
                            <Save size={20} />
                            {saving ? 'Saving...' : 'Save Profile'}
                        </button>
                        <p className="text-muted small mt-4 mb-0 text-center">
                            Updating your profile will change the "Bill From" information on all new and existing invoices.
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Settings;
