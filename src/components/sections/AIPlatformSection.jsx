import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, MessageSquare, CalendarCheck, Users, LifeBuoy, ArrowRight } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionLabel from '@/components/SectionLabel';

const features = [
  { icon: MessageSquare, label: 'Intelligent Conversations' },
  { icon: CalendarCheck, label: 'Appointment Scheduling' },
  { icon: Users, label: 'Lead Qualification' },
  { icon: LifeBuoy, label: 'Customer Support Automation' },
];

export default function AIPlatformSection() {
  return (
    <SectionWrapper id="ai-platform">
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden glass-panel border border-blue-500/15">
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/6 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-500/4 rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">
            {/* Left content */}
            <div className="p-10 lg:p-16">
              <SectionLabel text="AI Solutions" />
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl tracking-[-0.04em] text-slate-50 mb-6">
                Intelligent Customer Engagement
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                We design intelligent AI assistants that help organizations automate customer interactions, answer business questions, schedule appointments, qualify leads, create support tickets, and integrate with existing business systems.
              </p>
              <p className="text-slate-400 leading-relaxed mb-10">
                These solutions extend your team while improving customer experience and operational efficiency — available 24/7 across every channel.
              </p>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all duration-300 pulse-glow"
              >
                Explore AI Solutions
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Right feature grid */}
            <div className="p-10 lg:p-16 lg:border-l border-slate-800/60">
              <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-8">
                <BrainCircuit size={30} className="text-blue-400" />
              </div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 mb-6">Platform Capabilities</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <motion.div
                    key={f.label}
                    className="flex items-center gap-3 glass-panel rounded-xl px-4 py-3"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <f.icon size={15} className="text-blue-400" />
                    </div>
                    <span className="text-slate-300 text-sm font-medium">{f.label}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl border border-emerald-500/15 bg-emerald-500/5">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <span className="text-emerald-400 font-medium">Omnichannel ready</span> — deploy across your website, phone, SMS, WhatsApp, and existing business platforms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}