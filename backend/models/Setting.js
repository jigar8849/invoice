const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema({
    businessName: { type: String, default: "Design Studio Pro" },
    businessEmail: { type: String, default: "hello@designstudiopro.com" },
    businessAddress: { type: String, default: "New York, USA" },
    businessPhone: { type: String, default: "+1 (555) 000-0000" },
    currencySymbol: { type: String, default: "$" },
    taxRate: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Setting', SettingSchema);
