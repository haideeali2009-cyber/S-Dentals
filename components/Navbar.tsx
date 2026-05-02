'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X, Clock, MapPin } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Bar - Hidden on mobile */}
      <div className="hidden md:flex justify-between items-center bg-teal-900 text-teal-50 px-8 py-2 text-sm font-medium">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-300" />
            <span>Mon - Sat: 9:00 AM - 9:00 PM</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-teal-300" />
            <span>Millat Chowk, Faisalabad</span>
          </div>
        </div>
        <div className="flex items-center gap-2 font-bold text-teal-300">
          <Phone className="w-4 h-4" />
          <a href="tel:03067861142">0306 7861142</a>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-md shadow-sm py-3'
            : 'bg-white py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex flex-col items-center group">
            <span className="font-heading font-black text-2xl tracking-tighter text-teal-900 group-hover:text-teal-700 transition-colors">
              S&apos;Dent<span className="text-blue-500">.</span>
            </span>
            <span className="font-heading text-[10px] uppercase tracking-widest text-slate-500 font-bold -mt-1">
              Dental Clinic
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-teal-700 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:03067861142"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5"
            >
              Book Appointment
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-700 hover:text-teal-700 focus:outline-none"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white z-50 p-6 flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <a href="#" className="flex flex-col items-start" onClick={() => setMobileMenuOpen(false)}>
                  <span className="font-heading font-black text-2xl tracking-tighter text-teal-900">
                    S&apos;Dent<span className="text-blue-500">.</span>
                  </span>
                </a>
                <button
                  className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-slate-800 py-3 border-b border-slate-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="mt-auto pt-8 flex flex-col gap-4">
                <a
                  href="tel:03067861142"
                  className="flex items-center justify-center gap-2 bg-slate-100 text-teal-800 font-bold py-3 px-4 rounded-xl"
                >
                  <Phone className="w-5 h-5" />
                  0306 7861142
                </a>
                <a
                  href="tel:03067861142"
                  className="bg-blue-600 text-white text-center font-bold py-4 px-4 rounded-xl shadow-lg shadow-blue-500/30"
                >
                  Book Appointment
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
