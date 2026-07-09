import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, FileText, ExternalLink, Trash2, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STATUS_LABELS = {
  unpaid: { label: 'Unpaid', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
  deposit_paid: { label: 'Deposit Paid', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
  paid_in_full: { label: 'Paid in Full', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
};

const emptyForm = {
  invoice_code: '',
  client_name: '',
  company_name: '',
  client_email: '',
  project_name: '',
  description: '',
  total_amount: '',
  deposit_amount: '',
  due_date: '',
  payment_status: 'unpaid',
  notes: '',
};

export default function AdminInvoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const generateInvoiceCode = () => {
    const year = new Date().getFullYear();
    const num = String(Math.floor(Math.random() * 900) + 100);
    return `INV-${year}-${num}`;
  };

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.Invoice.list('-created_date');
    setInvoices(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await base44.entities.Invoice.create({
      ...form,
      total_amount: parseFloat(form.total_amount),
      deposit_amount: parseFloat(form.deposit_amount),
    });
    setForm(emptyForm);
    setShowForm(false);
    setSaving(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this invoice?')) return;
    await base44.entities.Invoice.delete(id);
    load();
  };

  const copyLink = (id) => {
    const url = `${window.location.origin}/invoice/${id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const field = (label, key, type = 'text', opts = {}) => (
    <div>
      <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-1.5">{label}</label>
      {opts.textarea ? (
        <textarea
          className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500/60 resize-none"
          rows={3}
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          placeholder={opts.placeholder || ''}
        />
      ) : opts.select ? (
        <select
          className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-blue-500/60"
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        >
          <option value="unpaid">Unpaid</option>
          <option value="deposit_paid">Deposit Paid</option>
          <option value="paid_in_full">Paid in Full</option>
        </select>
      ) : (
        <input
          type={type}
          required={opts.required}
          step={type === 'number' ? '0.01' : undefined}
          className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500/60"
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          placeholder={opts.placeholder || ''}
        />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 px-6 md:px-12 lg:px-20 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <img
              src="https://media.base44.com/images/public/6a3a017dade2519962120550/73a5db831_ITAG1.png"
              alt="ITA"
              className="h-12 w-auto"
              style={{ filter: 'invert(1) brightness(2)' }}
            />
            <div>
              <h1 className="font-heading font-bold text-2xl text-slate-50">Invoice Management</h1>
              <p className="text-slate-500 text-sm font-mono">Admin Portal</p>
            </div>
          </div>
          <button
            onClick={() => { setForm(f => ({ ...f, invoice_code: generateInvoiceCode() })); setShowForm(true); }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all duration-300 pulse-glow"
          >
            <Plus size={16} />
            New Invoice
          </button>
        </div>

        {/* New Invoice Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-panel rounded-2xl p-8 mb-8 border border-blue-500/20"
            >
              <h2 className="font-heading font-bold text-xl text-slate-100 mb-6">Create New Invoice</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {field('Invoice Code *', 'invoice_code', 'text', { required: true, placeholder: 'e.g. INV-2024-001' })}
                {field('Client Name *', 'client_name', 'text', { required: true })}
                {field('Company Name', 'company_name')}
                {field('Client Email', 'client_email', 'email')}
                {field('Project / Service *', 'project_name', 'text', { required: true })}
                {field('Due Date', 'due_date', 'date')}
                {field('Total Amount ($) *', 'total_amount', 'number', { required: true, placeholder: '0.00' })}
                {field('Deposit Due ($) *', 'deposit_amount', 'number', { required: true, placeholder: '0.00' })}
                <div className="md:col-span-2">
                  {field('Description', 'description', 'text', { textarea: true, placeholder: 'Brief description of the project or service...' })}
                </div>
                <div className="md:col-span-2">
                  {field('Notes / Terms', 'notes', 'text', { textarea: true, placeholder: 'Payment terms, additional notes...' })}
                </div>
                {field('Payment Status', 'payment_status', 'text', { select: true })}
                <div className="md:col-span-2 flex gap-3 justify-end mt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-full border border-slate-700 text-slate-300 hover:text-white text-sm transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all duration-300 disabled:opacity-50">
                    {saving ? 'Creating...' : 'Create Invoice'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Invoices List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
          </div>
        ) : invoices.length === 0 ? (
          <div className="glass-panel rounded-2xl p-16 text-center">
            <FileText size={40} className="text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No invoices yet. Create your first invoice above.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {invoices.map((inv, i) => (
              <motion.div
                key={inv.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                    <span className="font-mono text-xs text-blue-400">{inv.invoice_code}</span>
                    <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${STATUS_LABELS[inv.payment_status]?.color}`}>
                      {STATUS_LABELS[inv.payment_status]?.label}
                    </span>
                  </div>
                  <p className="font-heading font-bold text-slate-100">{inv.client_name}{inv.company_name ? ` · ${inv.company_name}` : ''}</p>
                  <p className="text-slate-400 text-sm truncate">{inv.project_name}</p>
                </div>
                <div className="flex items-center gap-6 sm:gap-8 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-mono">Deposit</p>
                    <p className="font-heading font-bold text-blue-400">${inv.deposit_amount?.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-mono">Total</p>
                    <p className="font-heading font-bold text-slate-200">${inv.total_amount?.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyLink(inv.id)}
                      title="Copy client payment link"
                      className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/40 flex items-center justify-center transition-all"
                    >
                      <Copy size={15} className={copiedId === inv.id ? 'text-emerald-400' : 'text-slate-400'} />
                    </button>
                    <a
                      href={`/invoice/${inv.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open client view"
                      className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/40 flex items-center justify-center transition-all"
                    >
                      <ExternalLink size={15} className="text-slate-400" />
                    </a>
                    <button
                      onClick={() => handleDelete(inv.id)}
                      title="Delete invoice"
                      className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-red-600/20 border border-slate-700 hover:border-red-500/40 flex items-center justify-center transition-all"
                    >
                      <Trash2 size={15} className="text-slate-400 hover:text-red-400" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}