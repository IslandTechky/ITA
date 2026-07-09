import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Rocket, TrendingUp } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionLabel from '@/components/SectionLabel';

const steps = [
  {
    num: '01',
    icon: Search,
    title: 'Discover',
    description: 'Understand business goals, current processes, challenges, and opportunities across the organization.',
  },
  {
    num: '02',
    icon: PenTool,
    title: 'Design',
    description: 'Develop practical technology strategies, workflows, automation opportunities, and implementation roadmaps.',
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Implement',
    description: 'Deploy modern business systems, automation, integrations, dashboards, and AI solutions that drive measurable outcomes.',
  },
  {
    num: '04',
    icon: TrendingUp,
    title: 'Optimize',
    description: 'Continuously improve performance through analytics, reporting, automation enhancements, and ongoing business technology support.',
  },
];

export default function ProcessSection() {
  return (
    <SectionWrapper id="process" className="overflow-hidden">
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <SectionLabel text="Our Approach" />
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl tracking-[-0.04em] text-slate-50 mb-4">
            Our Business Technology Approach
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A proven methodology that transforms business challenges into practical, measurable technology outcomes.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical glow line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px">
            <div className="w-full h-full bg-gradient-to-b from-blue-600/0 via-blue-500/40 to-blue-600/0" />
            <motion.div
              className="absolute top-0 w-full h-24 bg-gradient-to-b from-transparent via-blue-400 to-transparent"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ opacity: 0.6 }}
            />
          </div>

          <div className="space-y-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="relative flex gap-8 md:gap-12 items-start"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-[#0F172A] border border-blue-500/30 flex items-center justify-center glow-blue">
                    <step.icon className="text-blue-400" size={22} />
                  </div>
                </div>

                <div className="pt-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-blue-500 tracking-widest">{step.num}</span>
                    <div className="h-px w-8 bg-blue-500/30" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl md:text-3xl text-slate-100 mb-3 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed max-w-lg">
                    {step.description}
                  </p>
                </div>

                {/* Large background number */}
                <span className="absolute -right-4 md:right-0 top-0 text-[100px] md:text-[140px] font-heading font-extrabold text-slate-800/10 leading-none select-none pointer-events-none">
                  {step.num}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}