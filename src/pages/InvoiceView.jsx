import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Shield, CreditCard, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import ParticleField from '@/components/ParticleField';

const STATUS_CONFIG = {
  unpaid: { label: 'Payment Due', icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/20' },
  deposit_paid: { label: 'Deposit Paid', icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20' },
  paid_in_full: { label: 'Paid in Full', icon: CheckCircle, color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
};

const fmt = (n) => n?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? '0.00';

export default function InvoiceView() {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.asServiceRole.entities.Invoice.get(id);
        setInvoice(data);
      } catch {
        setError('Invoice not found.');
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handlePay = async () => {
    // Block checkout from within iframes (builder preview)
    if (window.self !== window.top) {
      alert('Payment checkout is only available from the published app. Please open the published link directly.');
      return;
    }
    setPaying(true);
    setError('');
    try {
      const res = await base44.functions.invoke('createCheckoutSession', { invoice_id: id });
      if (res.data?.url) {
        window.location.href = res.data.url;
      } else {
        setError(res.data?.error || 'Unable to start payment. Please try again.');
        setPaying(false);
      }
    } catch (e) {
      setError('Unable to start payment. Please try again.');
      setPaying(false);
    }
  };

  const balance = invoice ? invoice.total_amount - invoice.deposit_amount : 0;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 flex flex-col">
      <ParticleField />

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-sky-400/5 rounded-full blur-[100px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 px-6 md:px-12 py-5 flex items-center justify-between border-b border-slate-800/50">
        <a href="/" className="flex items-center">
          <img
            src="https://media.base44.com/images/public/6a3a017dade2519962120550/73a5db831_ITAG1.png"
            alt="Innovative Tech Authority Group"
            className="h-12 w-auto"
            style={{ filter: 'invert(1) brightness(2)' }}
          />
        </a>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <Shield size={14} className="text-blue-400" />
          <span>Secure Payment Portal</span>
        </div>
      </nav>

      {/* Content */}
      <main className="relative z-10 flex-1 flex items-start justify-center px-4 py-12 md:py-20">
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="w-8 h-8 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
          </div>
        ) : error && !invoice ? (
          <div className="glass-panel rounded-2xl p-12 text-center max-w-md w-full">
            <AlertCircle size={40} className="text-red-400 mx-auto mb-4" />
            <p className="text-slate-300">{error}</p>
          </div>
        ) : invoice && (
          <motion.div
            className="w-full max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Invoice Card */}
            <div className="glass-panel rounded-2xl overflow-hidden border border-slate-700/30">
              {/* Card Header */}
              <div className="px-8 py-7 border-b border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 mb-1">Payment Request</p>
                  <h1 className="font-heading font-bold text-2xl text-slate-50">{invoice.project_name}</h1>
                </div>
                <div className="flex-shrink-0">
                  {(() => {
                    const s = STATUS_CONFIG[invoice.payment_status];
                    return (
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-mono ${s.bg} ${s.color}`}>
                        <s.icon size={15} />
                        {s.label}
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Client Info */}
              <div className="px-8 py-6 border-b border-slate-800/60 grid grid-cols-2 gap-x-8 gap-y-4">
                <div>
                  <p className="text-xs font-mono text-slate-500 mb-0.5">CLIENT</p>
                  <p className="text-slate-200 font-medium">{invoice.client_name}</p>
                </div>
                {invoice.company_name && (
                  <div>
                    <p className="text-xs font-mono text-slate-500 mb-0.5">COMPANY</p>
                    <p className="text-slate-200">{invoice.company_name}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs font-mono text-slate-500 mb-0.5">INVOICE #</p>
                  <p className="text-slate-200 font-mono">{invoice.invoice_code}</p>
                </div>
                {invoice.due_date && (
                  <div>
                    <p className="text-xs font-mono text-slate-500 mb-0.5">DUE DATE</p>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-slate-400" />
                      <p className="text-slate-200">{new Date(invoice.due_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              {invoice.description && (
                <div className="px-8 py-5 border-b border-slate-800/60">
                  <p className="text-xs font-mono text-slate-500 mb-2">DESCRIPTION</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{invoice.description}</p>
                </div>
              )}

              {/* Financials */}
              <div className="px-8 py-6 border-b border-slate-800/60 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Project Total</span>
                  <span className="font-heading font-bold text-slate-200">${fmt(invoice.total_amount)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Deposit Due</span>
                  <span className="font-heading font-bold text-blue-400 text-lg">${fmt(invoice.deposit_amount)}</span>
                </div>
                <div className="h-px bg-slate-800 my-2" />
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-sm">Balance Remaining After Deposit</span>
                  <span className="text-slate-400 font-medium">${fmt(balance)}</span>
                </div>
              </div>

              {/* Notes */}
              {invoice.notes && (
                <div className="px-8 py-5 border-b border-slate-800/60">
                  <p className="text-xs font-mono text-slate-500 mb-2">NOTES & TERMS</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{invoice.notes}</p>
                </div>
              )}

              {/* CTA */}
              <div className="px-8 py-7">
                {error && (
                  <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
                )}
                {invoice.payment_status === 'unpaid' ? (
                  <button
                    onClick={handlePay}
                    disabled={paying}
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-base transition-all duration-300 pulse-glow disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <CreditCard size={20} />
                    {paying ? 'Redirecting to Stripe...' : `Pay Deposit — $${fmt(invoice.deposit_amount)}`}
                  </button>
                ) : invoice.payment_status === 'deposit_paid' ? (
                  <div className="flex items-center justify-center gap-3 py-4 text-emerald-400">
                    <CheckCircle size={22} />
                    <span className="font-medium">Deposit of ${fmt(invoice.deposit_amount)} received. Thank you!</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-3 py-4 text-blue-400">
                    <CheckCircle size={22} />
                    <span className="font-medium">This invoice has been paid in full. Thank you!</span>
                  </div>
                )}
                <div className="flex items-center justify-center gap-2 mt-5 text-xs text-slate-600">
                  <Shield size={12} />
                  <span>Payments are processed securely via Stripe. Your card details are never stored.</span>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-slate-600 mt-6">
              Questions? Contact <span className="text-slate-500">Innovative Tech Authority Group</span>
            </p>
          </motion.div>
        )}
      </main>
    </div>
  );
}