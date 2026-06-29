import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Shield, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import ParticleField from '@/components/ParticleField';

export default function PaymentsLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    base44.auth.isAuthenticated().then(authed => {
      if (authed) window.location.href = '/payments/admin';
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await base44.auth.loginViaEmailPassword(email, password);
      window.location.href = '/payments/admin';
    } catch (err) {
      setError('Invalid email or password. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 flex flex-col">
      <ParticleField />
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-600/8 rounded-full blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 px-6 py-5 border-b border-slate-800/50 flex items-center justify-between">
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
          <span>Admin Access Only</span>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4">
        <motion.div
          className="w-full max-w-sm"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <Shield size={26} className="text-blue-400" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-slate-50 mb-1">Admin Login</h1>
            <p className="text-slate-500 text-sm">ITA Payment Portal — Staff Only</p>
          </div>

          <div className="glass-panel rounded-2xl p-8 border border-slate-700/30">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500/60"
                  placeholder="admin@innovativetech.com"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-3 pr-11 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500/60"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all duration-300 pulse-glow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-slate-600 mt-6">
            Access restricted to authorized ITA staff.
          </p>
        </motion.div>
      </main>
    </div>
  );
}