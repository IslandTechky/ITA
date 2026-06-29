import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Target } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionLabel from '@/components/SectionLabel';

const pillars = [
  { icon: Target, title: 'Business-Focused Solutions', desc: 'Technology should support your business—not complicate it. Every solution is designed around your organization\'s goals, processes, and long-term growth.' },
  { icon: Zap, title: 'Measurable Business Results', desc: 'Every implementation is focused on improving operational efficiency, reducing costs, strengthening decision-making, and delivering measurable business outcomes.' },
  { icon: Shield, title: 'Trusted Technology Partner', desc: 'We work alongside your team as a strategic technology partner—providing guidance, implementation, and ongoing support to help your organization grow with confidence.' },
];

export default function AboutSection({ aboutImage }) {
  return (
    <SectionWrapper id="about">
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <SectionLabel text="About Us" />
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl tracking-[-0.04em] text-slate-50 mb-6">
              Business Technology That Delivers Results
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Innovative Tech Authority was founded on a simple belief: technology should solve business problems—not create them. We partner with organizations to understand their operations, organize and leverage their business data, and implement practical technology solutions that improve efficiency, reduce operational costs, and support better business decisions.
            </p>
            <p className="text-slate-400 leading-relaxed mb-10">
              Our expertise spans Business Technology Implementation, Business Intelligence, Process Optimization, and Intelligent Automation. We don't simply deploy software—we design and implement technology solutions that align with your business goals, streamline operations, and deliver measurable business value.
            </p>

            <div className="space-y-6">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <p.icon className="text-blue-400" size={18} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-slate-100 mb-1">{p.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="rounded-2xl overflow-hidden glass-panel">
              <img
                src={aboutImage}
                alt="Abstract representation of interconnected technology network"
                className="w-full h-auto opacity-80"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-2xl bg-blue-600/20 border border-blue-500/20 backdrop-blur-sm flex flex-col items-center justify-center px-4 py-3">
              <span className="text-lg font-heading font-bold text-blue-400 leading-tight">Data</span>
              <span className="text-lg font-heading font-bold text-blue-400 leading-tight">Driven</span>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}