import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/payments/AdminLayout';
import { Copy, ExternalLink } from 'lucide-react';

const generateCode = () => {
  const year = new Date().getFullYear();
  const num = String(Math.floor(Math.random() * 900) + 100);
  return `INV-${year}-${num}`;
};

const emptyForm = {
  invoice_code: generateCode(),
  client_name: '',
  company_name: '',
  client_email: '',
  project_name: '',
  description: '',
  total_amount: '',
  deposit_amount: '',
  due_date: '',
  notes: '',
};

export default function CreateRequest() {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState(null);
  const [copied, setCopied] = useState(false);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const inv = await base44.entities.Invoice.create({
      ...form,
      total_amount: parseFloat(form.total_amount),
      deposit_amount: parseFloat(form.deposit_amount),
      payment_status: 'unpaid',
    });
    setSaving(false);
    setCreated(inv);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/invoice/${created.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Field = ({ label, name, type = 'text', required, placeholder, textarea }) => (
    <div>
      <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-1.5">
        {label}{required && ' *'}
      </label>
      {textarea ? (
        <textarea
          rows={3}
          className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500/60 resize-none"
          value={form[name]}
          onChange={e => set(name, e.target.value)}
          placeholder={placeholder || ''}
        />
      ) : (
        <input
          type={type}
          required={required}
          step={type === 'number' ? '0.01' : undefined}
          className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500/60"
          value={form[name]}
          onChange={e => set(name, e.target.value)}
          placeholder={placeholder || ''}
        />
      )}
    </div>
  );

  if (created) {
    const link = `${window.location.origin}/invoice/${created.id}`;
    return (
      <AdminLayout>
        <div className="max-w-xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-5">
            <ExternalLink size={28} className="text-emerald-400" />
          </div>
          <h1 className="font-heading font-bold text-2xl text-slate-50 mb-2">Payment Request Created</h1>
          <p className="text-slate-400 text-sm mb-8">Share this secure link with your client to collect payment.</p>

          <div className="glass-panel rounded-2xl p-6 mb-6 border border-slate-700/30">
            <p className="text-xs font-mono text-slate-500 mb-2 uppercase tracking-widest">Client Payment Link</p>
            <p className="text-blue-400 text-sm font-mono break-all mb-4">{link}</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={copyLink}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all"
              >
                <Copy size={15} />
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
              <a
                href={`/invoice/${created.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-700 text-slate-300 hover:text-white text-sm transition-colors"
              >
                <ExternalLink size={15} />
                Preview
              </a>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => { setForm({ ...emptyForm, invoice_code: generateCode() }); setCreated(null); }}
              className="px-5 py-2.5 rounded-full border border-slate-700 text-slate-300 hover:text-white text-sm transition-colors"
            >
              Create Another
            </button>
            <button
              onClick={() => navigate('/payments/admin/invoices')}
              className="px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm transition-colors"
            >
              View All Invoices
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-2xl text-slate-50">Create Payment Request</h1>
          <p className="text-slate-500 text-sm mt-1">Fill in the details to generate a client payment link.</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-8 border border-slate-700/30 grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Invoice Code" name="invoice_code" required />
          <Field label="Client Name" name="client_name" required />
          <Field label="Company Name" name="company_name" />
          <Field label="Client Email" name="client_email" type="email" />
          <Field label="Project / Service" name="project_name" required />
          <Field label="Due Date" name="due_date" type="date" />
          <Field label="Total Amount ($)" name="total_amount" type="number" required placeholder="0.00" />
          <Field label="Deposit Due ($)" name="deposit_amount" type="number" required placeholder="0.00" />
          <div className="md:col-span-2">
            <Field label="Description" name="description" textarea placeholder="Brief description of the project or service..." />
          </div>
          <div className="md:col-span-2">
            <Field label="Notes & Terms" name="notes" textarea placeholder="Payment terms, conditions..." />
          </div>
          <div className="md:col-span-2 flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate('/payments/admin')} className="px-6 py-2.5 rounded-full border border-slate-700 text-slate-300 hover:text-white text-sm transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all pulse-glow disabled:opacity-50">
              {saving ? 'Creating...' : 'Create & Get Link'}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}