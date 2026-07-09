import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function FooterSection() {
  return (
    <footer className="relative border-t border-slate-800/50 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative px-6 md:px-12 lg:px-20 max-w-7xl mx-auto py-20 lg:py-28">
        <div className="flex justify-center mb-12">
          <img
            src="https://media.base44.com/images/public/6a3a017dade2519962120550/73a5db831_ITAG1.png"
            alt="Innovative Tech Authority Group"
            className="h-20 w-auto opacity-80"
            style={{ filter: 'invert(1) brightness(2)' }}
          />
        </div>
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-5xl lg:text-6xl tracking-[-0.04em] text-slate-50 mb-6">
            Let's Discuss Your Project
          </h2>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-10 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-lg transition-all duration-300 pulse-glow"
          >
            Schedule a Consultation
            <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <div className="border-t border-slate-800/50 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <img
            src="https://media.base44.com/images/public/6a3a017dade2519962120550/73a5db831_ITAG1.png"
            alt="Innovative Tech Authority Group"
            className="h-12 w-auto"
            style={{ filter: 'invert(1) brightness(2)' }}
          />

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-mono uppercase tracking-widest text-slate-500 hover:text-blue-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-slate-600 font-mono">
            &copy; {new Date().getFullYear()} Innovative Tech Authority
          </p>
        </div>
      </div>
    </footer>
  );
}