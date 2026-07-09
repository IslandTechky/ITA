import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, ArrowRight } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionLabel from '@/components/SectionLabel';

const valueProps = [
  'Business-first approach — not technology for technology\'s sake',
  'Practical implementation focused on measurable business outcomes',
  'Expertise in data, automation, AI, analytics, and systems integration',
  'Modern cloud-first architecture built for long-term growth',
  'Personalized consulting and implementation services',
];

const contactMethods = ['Email', 'Phone', 'Either'];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '', problem: '', preferred_contact: 'Email',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [activeValueProp, setActiveValueProp] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveValueProp((p) => (p + 1) % valueProps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <SectionWrapper id="contact">
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left - Value Props */}
          <div className="flex flex-col justify-center">
            <SectionLabel text="Get Started" />
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl tracking-[-0.04em] text-slate-50 mb-6">
              Ready to Modernize Your Business?
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-12">
              Whether you're improving business operations, implementing new technology, automating workflows, or exploring AI — Innovative Tech Authority can help you build practical solutions that create measurable business value.
            </p>

            <div className="relative h-16 mb-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeValueProp}
                  className="absolute inset-0 flex items-center gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-1 h-10 rounded-full bg-blue-500" />
                  <span className="text-xl md:text-2xl font-heading font-bold text-slate-200">
                    {valueProps[activeValueProp]}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex gap-2">
              {valueProps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveValueProp(i)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === activeValueProp ? 'w-8 bg-blue-500' : 'w-4 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div>
            {submitted ? (
              <motion.div
                className="glass-panel rounded-2xl p-10 flex flex-col items-center justify-center text-center min-h-[500px]"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle className="text-blue-400 mb-6" size={48} />
                <h3 className="font-heading font-bold text-2xl text-slate-100 mb-3">
                  Thank You
                </h3>
                <p className="text-slate-400">
                  We've received your inquiry and will reach out within 24 hours to schedule your discovery call.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-panel rounded-2xl p-8 lg:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField label="Name" name="name" value={form.name} onChange={handleChange} required />
                  <FormField label="Company" name="company" value={form.company} onChange={handleChange} required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
                  <FormField label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
                </div>
                <FormField
                  label="What business problem are you trying to solve?"
                  name="problem"
                  value={form.problem}
                  onChange={handleChange}
                  textarea
                  required
                />

                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.15em] text-slate-400 mb-3">
                    Preferred Contact Method
                  </label>
                  <div className="flex gap-3">
                    {contactMethods.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, preferred_contact: m }))}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                          form.preferred_contact === m
                            ? 'bg-blue-600 text-white glow-blue'
                            : 'glass-panel text-slate-400 hover:text-white hover:border-blue-500/40'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full group flex items-center justify-center gap-2 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-base transition-all duration-300 pulse-glow disabled:opacity-60"
                >
                  {sending ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Schedule a Consultation
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function FormField({ label, name, type = 'text', value, onChange, textarea, required }) {
  return (
    <div className="relative">
      <label className="block text-xs font-mono uppercase tracking-[0.15em] text-slate-400 mb-2">
        {label}
      </label>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={4}
          className="w-full bg-transparent border-0 border-b border-slate-700 focus:border-blue-500 text-slate-100 text-base py-2 px-0 resize-none focus:outline-none focus:ring-0 transition-colors placeholder:text-slate-600"
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className="w-full bg-transparent border-0 border-b border-slate-700 focus:border-blue-500 text-slate-100 text-base py-2 px-0 focus:outline-none focus:ring-0 transition-colors placeholder:text-slate-600"
        />
      )}
    </div>
  );
}