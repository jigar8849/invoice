import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import InvoiceDetails from './pages/InvoiceDetails';
import InvoicesList from './pages/InvoicesList';
import NewInvoice from './pages/NewInvoice';
import Dashboard from './pages/Dashboard';
import WalletPage from './pages/WalletPage';
import SettingsPage from './pages/Settings';
import { LayoutDashboard, Receipt, Wallet, FileText, Settings, Search, Bell } from 'lucide-react';

function AppContent() {
    const location = useLocation();

    const isActive = (path) => {
        if (path === '/invoices' && location.pathname.startsWith('/invoices')) return true;
        return location.pathname === path;
    };

    return (
        <div className="app-wrapper">
            {/* Sidebar */}
            <aside className="sidebar-container d-flex flex-column">
                <div className="d-flex align-items-center gap-2 mb-5">
                    <div style={{ background: 'var(--primary-color)', padding: '0.4rem', borderRadius: '8px' }}>
                        <Receipt size={24} />
                    </div>
                    <h1 className="h5 fw-bold m-0">Monefy</h1>
                </div>

                <div className="flex-grow-1">
                    <p className="text-uppercase text-muted fw-semibold small mb-3">Main Menu</p>
                    <nav>
                        <Link
                            to="/dashboard"
                            className={`sidebar-link ${isActive('/dashboard') ? 'active' : ''}`}
                        >
                            <LayoutDashboard size={20} />
                            <span>Dashboard</span>
                        </Link>
                        <Link
                            to="/invoices"
                            className={`sidebar-link ${isActive('/invoices') ? 'active' : ''}`}
                        >
                            <FileText size={20} />
                            <span>Invoices</span>
                        </Link>
                        <Link
                            to="/wallet"
                            className={`sidebar-link ${isActive('/wallet') ? 'active' : ''}`}
                        >
                            <Wallet size={20} />
                            <span>My Wallet</span>
                        </Link>
                    </nav>
                </div>

                <div className="mt-auto">
                    <nav>
                        <Link
                            to="/settings"
                            className={`sidebar-link ${isActive('/settings') ? 'active' : ''}`}
                        >
                            <Settings size={20} />
                            <span>Settings</span>
                        </Link>
                    </nav>
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className="main-wrapper">
                {/* Top Bar */}
                <header className="topbar">
                    <div className="position-relative" style={{ width: '400px' }}>
                        <Search className="position-absolute translate-middle-y ms-3" style={{ top: '50%', color: '#adb5bd' }} size={18} />
                        <input
                            type="text"
                            className="form-control border-0 bg-light rounded-pill ps-5"
                            placeholder="Search..."
                            style={{ paddingLeft: '3rem' }}
                        />
                    </div>
                    <div className="d-flex align-items-center gap-4">
                        <Bell size={20} className="text-secondary cursor-pointer" />
                        <div className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center" style={{ height: '35px', width: '35px', fontSize: '0.8rem', fontWeight: '700' }}>
                            JD
                        </div>
                    </div>
                </header>

                {/* Dynamic Route Container */}
                <div className="container-fluid p-4">
                    <Routes>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/invoices" element={<InvoicesList />} />
                        <Route path="/invoices/new" element={<NewInvoice />} />
                        <Route path="/invoices/:id" element={<InvoiceDetails />} />
                        <Route path="/wallet" element={<WalletPage />} />
                        <Route path="/settings" element={<SettingsPage />} />
                        <Route path="/" element={<Navigate to="/dashboard" />} />
                        <Route path="*" element={<Navigate to="/dashboard" />} />
                    </Routes>
                </div>
            </div>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
