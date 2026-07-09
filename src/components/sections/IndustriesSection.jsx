import React from 'react';
import { motion } from 'framer-motion';
import { Gauge, BarChart3, MessageSquare, Layers, Workflow, BrainCircuit } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionLabel from '@/components/SectionLabel';

const industries = [
  { icon: Gauge, name: 'Operational Efficiency', desc: 'Streamline business operations by eliminating bottlenecks, simplifying workflows, and improving productivity across your organization.' },
  { icon: BarChart3, name: 'Business Intelligence', desc: 'Transform business data into executive dashboards, KPI reporting, and meaningful insights that support confident decision-making.' },
  { icon: MessageSquare, name: 'Customer Experience', desc: 'Deliver faster, more responsive customer service through AI-powered communication, intelligent engagement, and connected business systems.' },
  { icon: Layers, name: 'Technology Modernization', desc: 'Modernize legacy systems and implement scalable technology platforms that support long-term business growth.' },
  { icon: Workflow, name: 'Intelligent Automation', desc: 'Reduce manual effort through workflow automation, system integrations, approvals, reminders, notifications, and digital business processes.' },
  { icon: BrainCircuit, name: 'Decision Support', desc: 'Equip leadership with accurate reporting, real-time visibility, and business intelligence that drives smarter strategic decisions.' },
];

export default function IndustriesSection() {
  return (
    <SectionWrapper id="industries">
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel text="Who We Serve" />
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl tracking-[-0.04em] text-slate-50 mb-4">
            Helping Businesses Operate Smarter
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Every organization has unique operational challenges. We help businesses, educational institutions, government agencies, healthcare providers, hospitality organizations, and commercial enterprises modernize operations using practical technology solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              className="group glass-panel glass-panel-hover rounded-2xl p-6 lg:p-8 transition-all duration-500 cursor-default flex flex-col h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="w-11 h-11 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-5 group-hover:bg-blue-600/20 transition-colors">
                <ind.icon className="text-blue-400" size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-100 mb-2 tracking-tight">
                {ind.name}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {ind.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}