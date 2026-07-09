import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import ParticleField from '@/components/ParticleField';

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.08, duration: 0.6, ease: 'easeOut' }
  })
};

export default function HeroSection({ heroImage }) {
  const headlineWords = 'Helping Organizations Modernize, Automate, and Grow Through Business Technology'.split(' ');

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <ParticleField />

      <div className="absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/30 via-[#020617]/60 to-[#020617]" />
        <img
          src={heroImage}
          alt="Abstract digital network visualization"
          className="w-full h-full object-cover opacity-20 mix-blend-screen" />
        
      </div>

      <div className="absolute inset-0 z-[1]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-sky-400/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pt-32 pb-20">
        <div className="max-w-4xl">
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}>
            
            <div className="w-2 h-2 rounded-full bg-blue-500 line-glow" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-blue-400">
              Business Technology Implementation
            </span>
          </motion.div>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.04em] mb-8">
            {headlineWords.map((word, i) => (
              <motion.span
                key={i}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
                className="inline-block mr-[0.3em]"
                style={
                  ['Modernize,', 'Automate,', 'Grow'].includes(word)
                    ? { backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', paddingBottom: '0.1em' }
                    : { color: '#F8FAFC' }
                }
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}>
            
            We help organizations make better decisions and operate more efficiently by implementing business technology, organizing business data, automating workflows, integrating systems, and deploying practical AI solutions.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}>
            
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-base transition-all duration-300 pulse-glow">
              
              Book a Consultation
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-panel text-slate-300 hover:text-white font-medium text-base transition-all duration-300 hover:border-blue-500/40">
              
              Explore Our Services
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-slate-500 hover:text-blue-400 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
        
        <ChevronDown size={28} />
      </motion.a>
    </section>);

}