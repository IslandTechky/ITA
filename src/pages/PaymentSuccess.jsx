import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowLeft, Printer, Shield } from 'lucide-react';
import ParticleField from '@/components/ParticleField';

const fmt = (n) => n?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? '0.00';

export default function PaymentSuccess() {
  const params = new URLSearchParams(window.location.search);
  const invoiceId = params.get('invoice_id');
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!invoiceId) { setLoading(false); return; }
    base44.asServiceRole.entities.Invoice.get(invoiceId)
      .then(data => setInvoice(data))
      .finally(() => setLoading(false));
  }, [invoiceId]);

  const paymentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 flex flex-col print:bg-white print:text-slate-900">
      <ParticleField />
      <div className="fixed inset-0 pointer-events-none z-[1] print:hidden">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-emerald-600/8 rounded-full blur-[120px]" />
      </div>

      <nav className="relative z-10 px-6 md:px-12 py-5 border-b border-slate-800/50 flex items-center justify-between print:hidden">
        <a href="/">
          <img
            src="https://media.base44.com/images/public/6a3a017dade2519962120550/73a5db831_ITAG1.png"
            alt="Innovative Tech Authority Group"
            className="h-10 w-auto"
            style={{ filter: 'invert(1) brightness(2)' }}
          />
        </a>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <Shield size={13} className="text-blue-400" />
          <span>Payment Confirmation</span>
        </div>
      </nav>

      {/* Print header */}
      <div className="hidden print:block px-8 py-6 border-b border-slate-200">
        <h1 className="font-bold text-xl">Innovative Tech Authority Group</h1>
        <p className="text-slate-500 text-sm">Payment Receipt</p>
      </div>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        {loading ? (
          <div className="w-7 h-7 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
        ) : (
          <motion.div
            className="w-full max-w-lg"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Success Header */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4 print:hidden"
              >
                <CheckCircle size={32} className="text-emerald-400" />
              </motion.div>
              <h1 className="font-heading font-bold text-2xl text-slate-50 print:text-slate-900">Payment Confirmed</h1>
              <p className="text-slate-400 text-sm mt-1 print:text-slate-600">Your payment has been processed successfully.</p>
            </div>

            {/* Receipt Card */}
            <div className="glass-panel rounded-2xl overflow-hidden border border-emerald-500/20 print:border print:border-slate-300 print:shadow-none">
              {/* Receipt Header */}
              <div className="px-8 py-5 bg-emerald-500/5 border-b border-slate-800/60 print:bg-slate-50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 print:text-emerald-700">Payment Receipt</p>
                    {invoice && <p className="font-heading font-bold text-slate-100 print:text-slate-900 mt-0.5">{invoice.project_name}</p>}
                  </div>
                  <CheckCircle size={22} className="text-emerald-400 print:hidden" />
                </div>
              </div>

              {/* Receipt Details */}
              <div className="px-8 py-6 space-y-4">
                {invoice && (
                  <>
                    <Row label="Client" value={invoice.client_name + (invoice.company_name ? ` · ${invoice.company_name}` : '')} />
                    <Row label="Invoice Number" value={invoice.invoice_code} mono />
                  </>
                )}
                <Row label="Payment Date" value={paymentDate} />
                {invoice?.stripe_payment_intent_id && (
                  <Row label="Stripe Reference" value={invoice.stripe_payment_intent_id} mono small />
                )}
                <div className="h-px bg-slate-800 print:bg-slate-200" />
                {invoice && (
                  <>
                    <Row label="Amount Paid (Deposit)" value={`$${fmt(invoice.deposit_amount)}`} highlight />
                    <Row label="Project Total" value={`$${fmt(invoice.total_amount)}`} />
                    <Row label="Remaining Balance" value={`$${fmt(invoice.total_amount - invoice.deposit_amount)}`} muted />
                  </>
                )}
              </div>

              <div className="px-8 py-5 border-t border-slate-800/60 bg-slate-900/30 print:bg-slate-50">
                <p className="text-xs text-slate-500 text-center print:text-slate-600">
                  Thank you for your payment. Our team will be in touch shortly to move your project forward.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-center gap-4 mt-6 print:hidden">
              {invoiceId && (
                <a href={`/invoice/${invoiceId}`} className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                  <ArrowLeft size={14} />
                  View Invoice
                </a>
              )}
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
              >
                <Printer size={14} />
                Print Receipt
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

function Row({ label, value, mono, small, highlight, muted }) {
  return (
    <div className="flex justify-between items-start gap-4">
      <span className="text-slate-500 text-sm print:text-slate-600 flex-shrink-0">{label}</span>
      <span className={`text-sm text-right break-all ${mono ? 'font-mono' : ''} ${small ? 'text-xs' : ''} ${highlight ? 'font-heading font-bold text-emerald-400 text-base print:text-emerald-700' : muted ? 'text-slate-500' : 'text-slate-200 font-medium print:text-slate-800'}`}>
        {value}
      </span>
    </div>
  );
}