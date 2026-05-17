'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const specs = [
  { label: 'Engine Capacity (cc)', value: 155, suffix: '' },
  { label: 'Max Torque (Nm)', value: 14.7, suffix: '' },
  { label: 'Wet Weight (kg)', value: 134, suffix: '' },
  { label: '0-100 km/h (s)', value: 3.8, suffix: '' },
];

function Counter({ from, to, suffix }: { from: number; to: number; suffix: string }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let current = from;
      const step = (to - from) / 60; // 60 frames
      const timer = setInterval(() => {
        current += step;
        if (current >= to) {
          setCount(to);
          clearInterval(timer);
        } else {
          setCount(current);
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, from, to]);

  return <span ref={ref}>{Number.isInteger(to) ? Math.floor(count) : count.toFixed(1)}{suffix}</span>;
}

export default function TechSpecs() {
  return (
    <section id="specs" className="py-24 bg-matte-black relative overflow-hidden">
      {/* Circuit board/Grid background effect */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">
              Core <span className="text-emerald-green">Telemetry</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Precision engineered for the urban grid. Featuring a liquid-cooled 155cc VVA engine mated to a lightweight Deltabox frame, delivering instantaneous torque and razor-sharp agility.
            </p>
            
            <ul className="space-y-4 text-sm font-medium text-gray-300">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-green" /> Dual-Channel ABS System
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-green" /> Assist & Slipper Clutch
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-green" /> Variable Valve Actuation (VVA)
              </li>
            </ul>
          </motion.div>

          <div className="md:w-1/2 grid grid-cols-2 gap-6 w-full">
            {specs.map((spec, index) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-card p-6 rounded-lg border-l-4 border-l-neon-cyan"
              >
                <div className="text-3xl md:text-5xl font-black mb-2 text-white font-mono">
                  <Counter from={0} to={spec.value} suffix={spec.suffix} />
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-widest">{spec.label}</div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
