import React from 'react';
import { motion } from 'framer-motion';

export default function SectionWrapper({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative py-16 md:py-20 lg:py-24 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30, z: -20 }}
        whileInView={{ opacity: 1, y: 0, z: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </section>
  );
}