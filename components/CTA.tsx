'use client';
import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function CTA() {
  return (
    <section className="py-20 relative overflow-hidden bg-slate-900">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop')] opacity-20 bg-cover bg-center mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-blue-900/90" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Ready to Transform Your Smile?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-teal-100 mb-10 max-w-2xl mx-auto"
          >
            Book your appointment today and experience premium dental care with our expert team in Faisalabad.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="tel:03067861142"
              className="inline-flex justify-center items-center gap-3 bg-white text-teal-900 font-bold text-lg px-8 py-4 rounded-full transition-all hover:scale-105 hover:bg-slate-100"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="https://wa.me/923067861142"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-3 bg-green-500 text-white font-bold text-lg px-8 py-4 rounded-full transition-all hover:scale-105 hover:bg-green-600"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              WhatsApp Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
