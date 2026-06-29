import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/payments/AdminLayout';
import { Copy, ExternalLink, Trash2, FileText } from 'lucide-react';

const STATUS_LABELS = {
  unpaid: { label: 'Unpaid', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
  deposit_paid: { label: 'Deposit Paid', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
  paid_in_full: { label: 'Paid in Full', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
  cancelled: { label: 'Cancelled', color: 'text-slate-400 bg-slate-400/10 border-slate-400/20' },
};

const fmt = (n) => n?.toLocaleString('en-US', { minimumFractionDigits: 2 }) ?? '0.00';

// filter: null = all, 'unpaid', 'deposit_paid', 'paid_in_full', 'cancelled'
export default function InvoiceList({ filter = null, title = 'All Invoices' }) {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const load = async () => {
    setLoading(true);
    const all = await base44.entities.Invoice.list('-created_date', 100);
    const filtered = filter ? all.filter(i => i.payment_status === filter) : all;
    setInvoices(filtered);
    setLoading(false);
  };

  useEffect(() => { load(); }, [filter]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this invoice?')) return;
    await base44.entities.Invoice.delete(id);
    load();
  };

  const copyLink = (id) => {
    navigator.clipboard.writeText(`${window.location.origin}/invoice/${id}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleStatusChange = async (id, status) => {
    await base44.entities.Invoice.update(id, { payment_status: status });
    load();
  };

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-50">{title}</h1>
          <p className="text-slate-500 text-sm mt-1">{loading ? '...' : `${invoices.length} invoice${invoices.length !== 1 ? 's' : ''}`}</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-7 h-7 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
        </div>
      ) : invoices.length === 0 ? (
        <div className="glass-panel rounded-2xl p-16 text-center border border-slate-700/30">
          <FileText size={36} className="text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No invoices found.</p>
        </div>
      ) : (
        <div className="glass-panel rounded-2xl border border-slate-700/30 overflow-hidden">
          <div className="divide-y divide-slate-800/50">
            {invoices.map(inv => (
              <div key={inv.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-slate-800/20 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-mono text-xs text-blue-400">{inv.invoice_code}</span>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${STATUS_LABELS[inv.payment_status]?.color}`}>
                      {STATUS_LABELS[inv.payment_status]?.label}
                    </span>
                  </div>
                  <p className="text-slate-200 font-medium text-sm">{inv.client_name}{inv.company_name ? ` · ${inv.company_name}` : ''}</p>
                  <p className="text-slate-500 text-xs truncate">{inv.project_name}</p>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-mono">Deposit</p>
                    <p className="font-heading font-bold text-blue-400 text-sm">${fmt(inv.deposit_amount)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-mono">Total</p>
                    <p className="font-heading font-bold text-slate-300 text-sm">${fmt(inv.total_amount)}</p>
                  </div>

                  {/* Status override */}
                  <select
                    className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-300 text-xs focus:outline-none focus:border-blue-500/60"
                    value={inv.payment_status}
                    onChange={e => handleStatusChange(inv.id, e.target.value)}
                  >
                    <option value="unpaid">Unpaid</option>
                    <option value="deposit_paid">Deposit Paid</option>
                    <option value="paid_in_full">Paid in Full</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  <div className="flex items-center gap-2">
                    <button onClick={() => copyLink(inv.id)} title="Copy link" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/40 flex items-center justify-center transition-all">
                      <Copy size={13} className={copiedId === inv.id ? 'text-emerald-400' : 'text-slate-400'} />
                    </button>
                    <a href={`/invoice/${inv.id}`} target="_blank" rel="noopener noreferrer" title="Client view" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/40 flex items-center justify-center transition-all">
                      <ExternalLink size={13} className="text-slate-400" />
                    </a>
                    <button onClick={() => handleDelete(inv.id)} title="Delete" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600/20 border border-slate-700 hover:border-red-500/40 flex items-center justify-center transition-all">
                      <Trash2 size={13} className="text-slate-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}