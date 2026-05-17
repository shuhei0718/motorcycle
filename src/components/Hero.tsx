'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-green/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col md:flex-row items-center justify-between z-10">
        
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left pt-10 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
              RAW POWER.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                RETRO SOUL.
              </span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-lg mx-auto md:mx-0"
          >
            Experience the apex of stealth cyber-punk design merged with classic cafe racer geometry. Built for the modern renegade.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <a href="#specs" className="w-full sm:w-auto px-8 py-4 rounded-sm bg-transparent border border-white/20 text-white font-bold hover:border-neon-cyan hover:text-neon-cyan hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all duration-300 uppercase tracking-widest text-sm text-center">
              Explore Specs
            </a>
            <a href="#book" className="w-full sm:w-auto px-8 py-4 rounded-sm bg-white text-matte-black font-bold hover:bg-emerald-green hover:shadow-[0_0_20px_rgba(0,255,102,0.4)] transition-all duration-300 uppercase tracking-widest text-sm text-center">
              Reserve Now
            </a>
          </motion.div>
        </div>

        {/* Motorcycle Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="md:w-1/2 relative mt-16 md:mt-0 h-[400px] md:h-[600px] w-full flex items-center justify-center"
        >
          <video
            src="/motorcycle.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="object-contain w-full h-full drop-shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}
