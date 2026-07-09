import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, BarChart3, Workflow, Headphones } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionLabel from '@/components/SectionLabel';

const services = [
  {
    icon: Monitor,
    tag: 'IMPLEMENTATION',
    title: 'Business Technology Implementation',
    description:
      'Implement and integrate modern business platforms that improve collaboration, streamline operations, and create a strong technology foundation for future growth.',
    bullets: ['Microsoft 365', 'Cloud Solutions', 'Digital Workplace', 'System Integration', 'Technology Modernization'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  },
  {
    icon: BarChart3,
    tag: 'BUSINESS INTELLIGENCE',
    title: 'Business Data & Intelligence',
    description:
      'Help organizations organize, govern, and leverage business data to improve reporting, decision-making, KPI visibility, and executive insight.',
    bullets: ['Executive Dashboards', 'Business Intelligence', 'KPI Reporting', 'Data Integration', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  },
  {
    icon: Workflow,
    tag: 'AUTOMATION',
    title: 'Business Process Automation',
    description:
      'Analyze business operations and implement intelligent automation that reduces manual work, improves productivity, connects systems, and standardizes business processes.',
    bullets: ['Workflow Automation', 'Approvals', 'Notifications', 'Business Integrations', 'AI-Assisted Workflows'],
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=80',
  },
  {
    icon: Headphones,
    tag: 'CUSTOMER EXPERIENCE',
    title: 'AI Customer Engagement Solutions',
    description:
      'Deploy AI-powered assistants that improve customer experience through intelligent conversations, lead qualification, appointment scheduling, customer support, and business knowledge automation.',
    bullets: ['AI Receptionists', 'AI Customer Support', 'Lead Qualification', 'Appointment Scheduling', 'Omnichannel Communication'],
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80',
  },
];

export default function ServicesSection() {
  return (
    <SectionWrapper id="services">
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <SectionLabel text="What We Do" />
        <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl tracking-[-0.04em] text-slate-50 mb-4">
          Business Technology Solutions
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mb-16">
          We implement practical technology that solves real business problems — not theoretical frameworks, but working solutions with measurable outcomes.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer flex flex-col h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1">
                    {service.tag}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="w-11 h-11 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-600/20 transition-colors">
                  <service.icon className="text-blue-400" size={20} />
                </div>
                <h3 className="font-heading font-bold text-lg text-slate-100 mb-3 tracking-tight leading-snug">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="space-y-1 mt-auto">
                  {service.bullets.map(b => (
                    <li key={b} className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="w-1 h-1 rounded-full bg-blue-500 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}