import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import TechSpecs from '@/components/TechSpecs';
import BookingForm from '@/components/BookingForm';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Preloader />
      <Navbar />
      <Hero />
      <Features />
      <TechSpecs />
      <BookingForm />
      
      {/* Footer */}
      <footer className="bg-matte-black py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-bold tracking-widest text-white uppercase">
            Veloce <span className="text-neon-cyan">Moto</span>
          </div>
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Veloce Moto. All rights reserved. Built for the cyber-punk generation.
          </div>
        </div>
      </footer>
    </main>
  );
}
