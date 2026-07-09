import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/payments/AdminLayout';
import { FileText, DollarSign, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const fmt = (n) => n?.toLocaleString('en-US', { minimumFractionDigits: 2 }) ?? '0.00';

const STATUS_LABELS = {
  unpaid: { label: 'Unpaid', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
  deposit_paid: { label: 'Deposit Paid', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
  paid_in_full: { label: 'Paid in Full', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
  cancelled: { label: 'Cancelled', color: 'text-slate-400 bg-slate-400/10 border-slate-400/20' },
};

export default function Dashboard() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Invoice.list('-created_date', 50).then(data => {
      setInvoices(data);
      setLoading(false);
    });
  }, []);

  const total = invoices.length;
  const paid = invoices.filter(i => i.payment_status === 'deposit_paid' || i.payment_status === 'paid_in_full');
  const outstanding = invoices.filter(i => i.payment_status === 'unpaid');
  const totalCollected = paid.reduce((sum, i) => sum + (i.deposit_amount || 0), 0);
  const totalOutstanding = outstanding.reduce((sum, i) => sum + (i.deposit_amount || 0), 0);

  const recent = invoices.slice(0, 5);

  const stats = [
    { label: 'Total Invoices', value: total, icon: FileText, color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-500/20' },
    { label: 'Collected', value: `$${fmt(totalCollected)}`, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-500/20' },
    { label: 'Outstanding', value: `$${fmt(totalOutstanding)}`, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-500/20' },
    { label: 'Paid Invoices', value: paid.length, icon: DollarSign, color: 'text-sky-400', bg: 'bg-sky-400/10 border-sky-500/20' },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-slate-50">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Overview of all payment requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(stat => (
          <div key={stat.label} className={`glass-panel rounded-2xl p-5 border ${stat.bg}`}>
            <div className={`w-9 h-9 rounded-xl ${stat.bg} border flex items-center justify-center mb-3`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <p className="text-xs font-mono text-slate-500 mb-1">{stat.label}</p>
            <p className={`font-heading font-bold text-xl ${stat.color}`}>{loading ? '—' : stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Invoices */}
      <div className="glass-panel rounded-2xl border border-slate-700/30 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800/60 flex items-center justify-between">
          <h2 className="font-heading font-semibold text-slate-200">Recent Requests</h2>
          <Link to="/payments/admin/invoices" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
            View all <ArrowRight size={12} />
          </Link>
        </div>
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="w-6 h-6 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
          </div>
        ) : recent.length === 0 ? (
          <div className="px-6 py-10 text-center text-slate-500 text-sm">No invoices yet.</div>
        ) : (
          <div className="divide-y divide-slate-800/50">
            {recent.map(inv => (
              <div key={inv.id} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-800/20 transition-colors">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <span className="font-mono text-xs text-blue-400">{inv.invoice_code}</span>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${STATUS_LABELS[inv.payment_status]?.color}`}>
                      {STATUS_LABELS[inv.payment_status]?.label}
                    </span>
                  </div>
                  <p className="text-slate-200 text-sm font-medium truncate">{inv.client_name}{inv.company_name ? ` · ${inv.company_name}` : ''}</p>
                  <p className="text-slate-500 text-xs truncate">{inv.project_name}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-slate-500 font-mono">Deposit</p>
                  <p className="font-heading font-bold text-blue-400">${fmt(inv.deposit_amount)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}