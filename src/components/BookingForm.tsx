'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { bookTestRide } from '@/app/actions/bookRide';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function BookingForm() {
  const [isPending, setIsPending] = useState(false);
  const [result, setResult] = useState<{ success?: boolean; message?: string; error?: string } | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setResult(null);

    const formData = new FormData(event.currentTarget);
    const response = await bookTestRide(null, formData);
    
    setResult(response);
    setIsPending(false);

    if (response.success) {
      (event.target as HTMLFormElement).reset();
    }
  }

  return (
    <section id="book" className="py-24 bg-dark-charcoal relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-8 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden"
        >
          {/* Subtle glow behind form */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="text-center mb-10 relative z-10">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-3">
              Claim Your <span className="text-white bg-clip-text">Ride</span>
            </h2>
            <p className="text-gray-400 text-sm">
              Schedule a test ride and experience the Veloce Moto firsthand.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  className="w-full bg-matte-black/50 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  className="w-full bg-matte-black/50 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required 
                  className="w-full bg-matte-black/50 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Preferred Date</label>
                <input 
                  type="date" 
                  name="date" 
                  required 
                  className="w-full bg-matte-black/50 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors color-scheme-dark"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
            </div>

            {result && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-sm flex items-center gap-3 text-sm ${result.success ? 'bg-emerald-green/10 text-emerald-green border border-emerald-green/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}
              >
                {result.success ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                {result.success ? result.message : result.error}
              </motion.div>
            )}

            <button 
              type="submit" 
              disabled={isPending}
              className="w-full py-4 bg-white text-matte-black font-bold uppercase tracking-widest text-sm rounded-sm hover:bg-neon-cyan hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
            >
              {isPending && <Loader2 size={18} className="animate-spin" />}
              {isPending ? 'Processing...' : 'Reserve Test Ride'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
