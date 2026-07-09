import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import {
  LayoutDashboard, Plus, FileText, CheckCircle, Clock, XCircle,
  Settings, LogOut, Menu, X, Shield
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/payments/admin' },
  { label: 'Create Request', icon: Plus, path: '/payments/admin/create' },
  { label: 'All Invoices', icon: FileText, path: '/payments/admin/invoices' },
  { label: 'Paid', icon: CheckCircle, path: '/payments/admin/paid' },
  { label: 'Outstanding', icon: Clock, path: '/payments/admin/outstanding' },
  { label: 'Cancelled', icon: XCircle, path: '/payments/admin/cancelled' },
];

export default function AdminLayout({ children }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    base44.auth.logout('/payments/login');
  };

  const NavLink = ({ item }) => {
    const active = location.pathname === item.path;
    return (
      <Link
        to={item.path}
        onClick={() => setMobileOpen(false)}
        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
          active
            ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
        }`}
      >
        <item.icon size={16} />
        {item.label}
      </Link>
    );
  };

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-slate-800/60">
        <Link to="/payments/admin" className="flex items-center gap-3">
          <img
            src="https://media.base44.com/images/public/6a3a017dade2519962120550/73a5db831_ITAG1.png"
            alt="ITA"
            className="h-8 w-auto"
            style={{ filter: 'invert(1) brightness(2)' }}
          />
          <div>
            <p className="text-xs font-heading font-bold text-slate-200 leading-none">ITA Payments</p>
            <p className="text-[10px] font-mono text-slate-500 mt-0.5">Admin Portal</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {navItems.map(item => <NavLink key={item.path} item={item} />)}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-slate-800/60 space-y-1">
        <Link
          to="/payments/admin/settings"
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            location.pathname === '/payments/admin/settings'
              ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Settings size={16} />
          Settings
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-56 flex-shrink-0 border-r border-slate-800/60 bg-slate-950/60 backdrop-blur-xl fixed top-0 left-0 h-full z-20">
        <Sidebar />
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/60">
        <Link to="/payments/admin" className="flex items-center gap-2">
          <img
            src="https://media.base44.com/images/public/6a3a017dade2519962120550/73a5db831_ITAG1.png"
            alt="ITA"
            className="h-7 w-auto"
            style={{ filter: 'invert(1) brightness(2)' }}
          />
          <span className="text-sm font-heading font-bold text-slate-200">ITA Payments</span>
        </Link>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-slate-400 hover:text-white">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-slate-950/95 backdrop-blur-xl pt-16">
          <Sidebar />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-56 pt-16 md:pt-0 min-h-screen">
        <div className="px-6 md:px-10 py-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}