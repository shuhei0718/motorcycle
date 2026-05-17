'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Zap, Shield } from 'lucide-react';

const features = [
  {
    title: 'Cyber-Optic LED',
    description: 'Ultra-bright signature halo headlight with active cornering illumination.',
    icon: Lightbulb,
  },
  {
    title: 'Akrapovič Stealth Exhaust',
    description: 'Matte carbon slip-on delivering a deep, resonant growl without the noise pollution.',
    icon: Zap,
  },
  {
    title: 'Scrambler Stance',
    description: 'Hand-stitched alcantara seat with aggressive tank geometry for optimal control.',
    icon: Shield,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-dark-charcoal relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Engineered for <span className="text-neon-cyan">Shadows</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Every component is meticulously crafted to blend cutting-edge cyber-punk aesthetics with raw mechanical purity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-card p-8 rounded-xl flex flex-col items-center text-center group cursor-pointer transition-all"
            >
              <div className="w-16 h-16 rounded-full bg-matte-black flex items-center justify-center mb-6 group-hover:bg-neon-cyan/20 group-hover:text-neon-cyan transition-colors border border-white/5">
                <feature.icon size={32} className="text-gray-300 group-hover:text-neon-cyan transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
