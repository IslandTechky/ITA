import React from 'react';
import AdminLayout from '@/components/payments/AdminLayout';
import { Shield, ExternalLink } from 'lucide-react';

export default function PaymentSettings() {
  return (
    <AdminLayout>
      <div className="max-w-xl">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-2xl text-slate-50">Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Payment portal configuration</p>
        </div>

        <div className="space-y-4">
          <div className="glass-panel rounded-2xl p-6 border border-slate-700/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                <Shield size={18} className="text-blue-400" />
              </div>
              <div>
                <h2 className="font-heading font-semibold text-slate-200">Stripe Integration</h2>
                <p className="text-xs text-slate-500">Payment processing via Stripe</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-slate-400">
              <div className="flex justify-between">
                <span>Mode</span>
                <span className="text-amber-400 font-mono text-xs px-2 py-0.5 bg-amber-400/10 rounded-full border border-amber-400/20">Test Mode</span>
              </div>
              <div className="flex justify-between">
                <span>Webhook</span>
                <span className="text-emerald-400 font-mono text-xs">Connected</span>
              </div>
            </div>
            <a
              href="https://dashboard.stripe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              Open Stripe Dashboard <ExternalLink size={12} />
            </a>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-slate-700/30">
            <h2 className="font-heading font-semibold text-slate-200 mb-2">Go Live</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              To accept real payments, go to <strong className="text-slate-300">Dashboard → Integrations</strong> and provide your live Stripe API keys.
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}